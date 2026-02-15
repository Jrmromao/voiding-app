import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Colors } from '@/constants/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useColorScheme } from '@/hooks/use-color-scheme';

import { useState, useCallback, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useRouter } from 'expo-router';

import { useUnit } from '@/context/UnitContext';
import { useActivity } from '@/context/ActivityContext';
import { initHealthKit, saveHealthWater, getTodayWater } from '@/utils/health';
import { Platform } from 'react-native';

export function HydrationCard() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const isDark = colorScheme === 'dark';
    const { formatVolume } = useUnit();
    const router = useRouter();

    const [hydration, setHydration] = useState(0);
    const [goal, setGoal] = useState(2000);

    // Initialize HealthKit
    useEffect(() => {
        initHealthKit().catch(err => console.log('HealthKit init failed', err));
    }, []);

    // Load data on focus
    useFocusEffect(
        useCallback(() => {
            const loadData = async () => {
                const storedGoal = await AsyncStorage.getItem('hydrationGoal');
                const lastResetDate = await AsyncStorage.getItem('lastHydrationReset');
                const today = new Date().toDateString();

                let waterValue = 0;

                // Sync with HealthKit (iOS) or Health Connect (Android)
                // The utility function handles platform checks internally
                const healthValue = await getTodayWater();
                if (healthValue > 0) {
                    waterValue = healthValue;
                }

                // If no Health data, check local storage logic
                if (waterValue === 0) {
                    if (lastResetDate !== today) {
                        await AsyncStorage.setItem('dailyHydration', '0');
                        await AsyncStorage.setItem('lastHydrationReset', today);
                        waterValue = 0;
                    } else {
                        const storedHydration = await AsyncStorage.getItem('dailyHydration');
                        if (storedHydration) waterValue = parseInt(storedHydration, 10);
                    }
                }

                setHydration(waterValue);
                // Also update local storage to match Health data if it was the source
                if (healthValue > 0) {
                    await AsyncStorage.setItem('dailyHydration', waterValue.toString());
                }

                if (storedGoal) setGoal(parseInt(storedGoal, 10));
            };
            loadData();
        }, [])
    );

    const { addActivity } = useActivity();

    const handleAdd = async (amount: number) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        const newValue = Math.min(hydration + amount, 5000); // Cap at 5L
        setHydration(newValue);
        await AsyncStorage.setItem('dailyHydration', newValue.toString());

        // Sync to HealthKit
        saveHealthWater(amount).catch(err => console.log('HK Save failed', err));

        // Log activity using ActivityContext
        await addActivity({
            type: 'water',
            title: 'Water Intake',
            amount: `${amount}ml`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            tag: 'LOGGED',
            tagColor: 'primary',
            timestamp: new Date().toISOString()
        });
    };

    const progress = Math.min(hydration / goal, 1) * 100;

    return (
        <View style={styles.container}>
            <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
                {/* Wave Background Effect - Simulated with Gradient for now */}
                <LinearGradient
                    colors={[isDark ? '#eebd2b10' : '#eebd2b05', isDark ? '#eebd2b20' : '#eebd2b15']}
                    style={styles.backgroundGradient}
                />

                <View style={styles.content}>
                    <View style={styles.topRow}>
                        <View>
                            <Text style={[styles.label, { color: theme.secondaryText }]}>HYDRATION BALANCE</Text>
                            <View style={styles.valueContainer}>
                                <Text style={[styles.value, { color: theme.text }]}>{formatVolume(hydration)}</Text>
                                <Text style={[styles.target, { color: theme.secondaryText }]}> / {formatVolume(goal)}</Text>
                            </View>
                        </View>
                        <View style={styles.iconContainer}>
                            <MaterialIcons name="water-drop" size={28} color={theme.primary} />
                        </View>
                    </View>

                    {/* Progress Bar */}
                    <View style={[styles.progressTrack, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : '#f4f3f0' }]}>
                        <View style={[styles.progressBar, { backgroundColor: theme.primary, width: `${progress}%` }]} />
                    </View>

                    <View style={styles.actionsRow}>
                        <Pressable
                            onPress={() => handleAdd(250)}
                            style={({ pressed }) => [
                                styles.actionButton,
                                { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#fff', borderColor: theme.border },
                                pressed && { opacity: 0.7 }
                            ]}
                        >
                            <MaterialIcons name="local-cafe" size={18} color={theme.text} />
                            <Text style={[styles.actionText, { color: theme.text }]}>+{formatVolume(250)}</Text>
                        </Pressable>
                        <Pressable
                            onPress={() => handleAdd(500)}
                            style={({ pressed }) => [
                                styles.actionButton,
                                { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#fff', borderColor: theme.border },
                                pressed && { opacity: 0.7 }
                            ]}
                        >
                            <MaterialIcons name="local-drink" size={18} color={theme.text} />
                            <Text style={[styles.actionText, { color: theme.text }]}>+{formatVolume(500)}</Text>
                        </Pressable>
                    </View>

                    <View style={styles.footer}>
                        <Text style={[styles.footerText, { color: theme.secondaryText }]}>{Math.round(progress)}% of your daily goal</Text>
                        <Pressable
                            onPress={() => {
                                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                                router.push('/modal');
                            }}
                            style={styles.adjustButton}
                        >
                            <Text style={[styles.adjustText, { color: theme.primary }]}>Adjust Goal</Text>
                            <MaterialIcons name="chevron-right" size={16} color={theme.primary} />
                        </Pressable>
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingTop: 8,
    },
    card: {
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    backgroundGradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    content: {
        padding: 20,
        gap: 16,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    label: {
        fontSize: 12,
        fontFamily: 'Manrope_600SemiBold',
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    valueContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    value: {
        fontSize: 28,
        fontFamily: 'Manrope_800ExtraBold',
    },
    target: {
        fontSize: 16,
        fontFamily: 'Manrope_500Medium',
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(238, 189, 43, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressTrack: {
        height: 12,
        borderRadius: 6,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        borderRadius: 6,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 4,
    },
    footerText: {
        fontSize: 13,
        fontFamily: 'Manrope_500Medium',
    },
    adjustButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },
    adjustText: {
        fontSize: 13,
        fontFamily: 'Manrope_700Bold',
    },
    actionsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 4,
    },
    actionButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 1,
    },
    actionText: {
        fontSize: 14,
        fontFamily: 'Manrope_600SemiBold',
    }
});
