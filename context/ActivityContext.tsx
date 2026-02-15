import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ActivityType = 'water' | 'voiding' | 'coffee' | 'bowel';

export interface ActivityItemProps {
    type: ActivityType;
    title: string;
    time: string;
    amount: string;
    tag?: string;
    tagColor?: string;
    timestamp: string; // ISO string
}

interface ActivityContextType {
    activities: ActivityItemProps[];
    addActivity: (activity: ActivityItemProps) => Promise<void>;
    deleteActivity: (timestamp: string) => Promise<void>;
    refreshActivities: () => Promise<void>;
    seedDatabase: () => Promise<void>;
}

const ActivityContext = createContext<ActivityContextType | undefined>(undefined);

export function ActivityProvider({ children }: { children: ReactNode }) {
    const [activities, setActivities] = useState<ActivityItemProps[]>([]);

    const refreshActivities = async () => {
        try {
            const logs = await AsyncStorage.getItem('activityLogs');
            if (logs) {
                setActivities(JSON.parse(logs));
            }
        } catch (error) {
            console.error("Failed to load activity logs", error);
        }
    };

    // Initial load
    useEffect(() => {
        refreshActivities();
    }, []);

    const addActivity = async (activity: ActivityItemProps) => {
        try {
            const existingLogs = await AsyncStorage.getItem('activityLogs');
            const logs = existingLogs ? JSON.parse(existingLogs) : [];

            const newLogs = [activity, ...logs].slice(0, 5000); // Keep last 5000

            await AsyncStorage.setItem('activityLogs', JSON.stringify(newLogs));
            setActivities(newLogs);
        } catch (error) {
            console.error("Failed to save activity log", error);
        }
    };

    const deleteActivity = async (timestamp: string) => {
        try {
            const existingLogs = await AsyncStorage.getItem('activityLogs');
            const logs = existingLogs ? JSON.parse(existingLogs) : [];
            const newLogs = logs.filter((log: ActivityItemProps) => log.timestamp !== timestamp);

            await AsyncStorage.setItem('activityLogs', JSON.stringify(newLogs));
            setActivities(newLogs);
        } catch (error) {
            console.error("Failed to delete activity log", error);
        }
    };

    const seedDatabase = async () => {
        const demoData: ActivityItemProps[] = [];

        const now = new Date();

        // Generate for last 14 days (2 weeks)
        for (let i = 0; i < 14; i++) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);

            // Helper to add random minutes variance (-20 to +20 mins)
            const getRandomTime = (baseDate: Date, hour: number, minute: number) => {
                const d = new Date(baseDate);
                const variance = Math.floor(Math.random() * 41) - 20;
                d.setHours(hour, minute + variance, 0);
                return d;
            };

            // 1. Morning Coffee
            const coffeeTime = getRandomTime(date, 8, 15);
            demoData.push({
                type: 'coffee',
                title: 'Coffee',
                time: coffeeTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                amount: '250ml',
                tag: 'Caffeine',
                tagColor: 'textSecondary',
                timestamp: coffeeTime.toISOString()
            });

            // 2. Morning Void
            const void1Time = getRandomTime(date, 9, 30);
            demoData.push({
                type: 'voiding',
                title: 'Voiding Log',
                time: void1Time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                amount: '150ml',
                tag: 'SMALL',
                tagColor: 'textSecondary',
                timestamp: void1Time.toISOString()
            });

            // 3. Morning Water
            const water1Time = getRandomTime(date, 10, 15);
            demoData.push({
                type: 'water',
                title: 'Water',
                time: water1Time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                amount: '300ml',
                tag: 'Hydration',
                tagColor: 'blue',
                timestamp: water1Time.toISOString()
            });

            // 4. Lunch Void
            const void2Time = getRandomTime(date, 12, 45);
            demoData.push({
                type: 'voiding',
                title: 'Voiding Log',
                time: void2Time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                amount: '300ml',
                tag: 'MEDIUM',
                tagColor: 'green',
                timestamp: void2Time.toISOString()
            });

            // 5. Afternoon Water
            const water2Time = getRandomTime(date, 14, 30);
            demoData.push({
                type: 'water',
                title: 'Water',
                time: water2Time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                amount: '500ml',
                tag: 'Hydration',
                tagColor: 'blue',
                timestamp: water2Time.toISOString()
            });

            // 6. Afternoon Void
            const void3Time = getRandomTime(date, 16, 45);
            demoData.push({
                type: 'voiding',
                title: 'Voiding Log',
                time: void3Time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                amount: '400ml',
                tag: 'LARGE',
                tagColor: 'textSecondary',
                timestamp: void3Time.toISOString()
            });

            // 7. Evening Water
            const water3Time = getRandomTime(date, 19, 0);
            demoData.push({
                type: 'water',
                title: 'Water',
                time: water3Time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                amount: '250ml',
                tag: 'Hydration',
                tagColor: 'blue',
                timestamp: water3Time.toISOString()
            });

            // 8. Evening Void
            const void4Time = getRandomTime(date, 21, 15);
            demoData.push({
                type: 'voiding',
                title: 'Voiding Log',
                time: void4Time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                amount: '250ml',
                tag: 'MEDIUM',
                tagColor: 'green',
                timestamp: void4Time.toISOString()
            });

            // Occasional Bowel Movement (every ~2 days)
            if (i % 2 === 0) {
                const bowelTime = getRandomTime(date, 8, 45);
                demoData.push({
                    type: 'bowel',
                    title: 'Bowel Movement',
                    time: bowelTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    amount: 'Normal',
                    tag: 'NORMAL',
                    tagColor: 'green',
                    timestamp: bowelTime.toISOString()
                });
            }
        }

        // Sort by timestamp descending
        demoData.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

        await AsyncStorage.setItem('activityLogs', JSON.stringify(demoData));
        setActivities(demoData);
    };

    return (
        <ActivityContext.Provider value={{ activities, addActivity, deleteActivity, refreshActivities, seedDatabase }}>
            {children}
        </ActivityContext.Provider>
    );
}

export function useActivity() {
    const context = useContext(ActivityContext);
    if (context === undefined) {
        throw new Error('useActivity must be used within an ActivityProvider');
    }
    return context;
}
