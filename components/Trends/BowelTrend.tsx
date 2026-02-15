import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';

import { Period } from './SegmentedControl';

import { useActivity } from '@/context/ActivityContext';
import { useMemo } from 'react';

export function BowelTrend({ period }: { period: Period }) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const isDark = colorScheme === 'dark';
    const { activities } = useActivity();

    const { data, subtitle } = useMemo(() => {
        const now = new Date();
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        // Filter bowel logs
        const bowelLogs = activities.filter(a => a.type === 'bowel');

        let data: { day: string; logged: boolean }[] = [];
        let subtitle = "";

        if (period === 'Day') {
            const labels = ['6a', '9a', '12p', '3p', '6p', '9p'];
            // Blocks: 6-9, 9-12, 12-15, 15-18, 18-21, 21-24
            // Or simpler: check if any log in specific ranges
            // ranges: 0-9 (early), 9-12, 12-15, 15-18, 18-21, 21-24
            // But UI has 6 slots. 
            // 6a covers start-9, 9a covers 9-12...

            data = labels.map(label => ({ day: label, logged: false }));

            let count = 0;
            bowelLogs.forEach(log => {
                const logDate = new Date(log.timestamp);
                if (logDate >= startOfDay) {
                    count++;
                    const h = logDate.getHours();
                    // map hour to index
                    // 6a -> <9 
                    // 9a -> 9-12
                    // 12p -> 12-15
                    // 3p -> 15-18
                    // 6p -> 18-21
                    // 9p -> >21

                    let idx = -1;
                    if (h < 9) idx = 0;
                    else if (h < 12) idx = 1;
                    else if (h < 15) idx = 2;
                    else if (h < 18) idx = 3;
                    else if (h < 21) idx = 4;
                    else idx = 5;

                    if (idx >= 0) data[idx].logged = true;
                }
            });
            subtitle = `${count} Movement${count !== 1 ? 's' : ''}`;

        } else if (period === 'Week') {
            const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
            const msPerDay = 24 * 60 * 60 * 1000;
            data = new Array(7).fill(null).map(() => ({ day: '', logged: false }));

            // Initialize labels
            for (let i = 0; i < 7; i++) {
                const day = new Date(now.getTime() - ((6 - i) * msPerDay));
                data[i].day = dayLabels[day.getDay()];
            }

            let daysWithLog = 0;
            const loggedDays = new Set<number>(); // 0-6 index

            bowelLogs.forEach(log => {
                const logDate = new Date(log.timestamp);
                const logDayStart = new Date(logDate.getFullYear(), logDate.getMonth(), logDate.getDate());
                const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

                const diffTime = todayStart.getTime() - logDayStart.getTime();
                const diffDays = Math.floor(diffTime / msPerDay);

                if (diffDays >= 0 && diffDays < 7) {
                    const bucketIdx = 6 - diffDays;
                    data[bucketIdx].logged = true;
                    loggedDays.add(bucketIdx);
                }
            });

            subtitle = `${loggedDays.size}/7 Days`;

        } else {
            // Month
            const msPerWeek = 7 * 24 * 60 * 60 * 1000;
            data = [
                { day: 'W1', logged: false },
                { day: 'W2', logged: false },
                { day: 'W3', logged: false },
                { day: 'W4', logged: false }
            ];

            const loggedWeeks = new Set<number>();

            bowelLogs.forEach(log => {
                const logDate = new Date(log.timestamp);
                const diffTime = now.getTime() - logDate.getTime();
                const diffWeeks = Math.floor(diffTime / msPerWeek);
                if (diffWeeks >= 0 && diffWeeks < 4) {
                    const bucketIdx = 3 - diffWeeks;
                    data[bucketIdx].logged = true;
                    loggedWeeks.add(bucketIdx);
                }
            });

            // Simple heuristic for subtitle
            if (loggedWeeks.size >= 3) subtitle = "High Regularity";
            else if (loggedWeeks.size >= 1) subtitle = "Low Regularity";
            else subtitle = "No Data";
        }

        return { data, subtitle };
    }, [activities, period]);

    return (
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.text }]}>Bowel Regularity</Text>
                <Text style={[styles.subtitle, { color: theme.secondaryText }]}>{subtitle}</Text>
            </View>

            <View style={styles.row}>
                {data.map((item, index) => (
                    <View key={index} style={styles.dayContainer}>
                        <View style={[
                            styles.indicator,
                            {
                                backgroundColor: item.logged ? theme.primary : (isDark ? 'rgba(255,255,255,0.1)' : '#f0f0f0')
                            }
                        ]}>
                            {item.logged && <MaterialIcons name="check" size={14} color="#fff" />}
                        </View>
                        <Text style={[styles.dayLabel, { color: theme.secondaryText }]}>{item.day}</Text>
                    </View>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    header: {
        marginBottom: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
    },
    title: {
        fontSize: 16,
        fontFamily: 'Manrope_700Bold',
    },
    subtitle: {
        fontSize: 12,
        fontFamily: 'Manrope_500Medium',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 4,
    },
    dayContainer: {
        alignItems: 'center',
        gap: 8,
    },
    indicator: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dayLabel: {
        fontSize: 12,
        fontFamily: 'Manrope_600SemiBold',
    }
});
