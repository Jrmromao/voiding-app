import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

import { HydrationTrend } from '@/components/Trends/HydrationTrend';
import { InsightCard } from '@/components/Trends/InsightCard';
import { VoidingChart } from '@/components/Trends/WeeklyChart';
import { BowelTrend } from '@/components/Trends/BowelTrend';
import { MaterialIcons } from '@expo/vector-icons';
import { Badge } from '@/components/ui/Badge';

import * as MailComposer from 'expo-mail-composer';
import { Pressable, Alert } from 'react-native';

import { SegmentedControl, Period } from '@/components/Trends/SegmentedControl';
import { useState } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, router } from 'expo-router';
import { useCallback } from 'react';
import { useActivity } from '@/context/ActivityContext';
import { generateMedicalReport } from '@/utils/report';
import { usePro } from '@/context/ProContext';

// ...

export default function TrendsScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const [period, setPeriod] = useState<Period>('Day');
    const [dailyGoal, setDailyGoal] = useState<number>(2000);
    const { activities } = useActivity();
    const { isPro } = usePro();
    const [isGenerating, setIsGenerating] = useState(false);

    useFocusEffect(
        useCallback(() => {
            AsyncStorage.getItem('hydrationGoal').then(g => {
                if (g) setDailyGoal(parseInt(g, 10));
            });

            // Check if backup is needed (Force User)
            AsyncStorage.getItem('lastBackupDate').then(date => {
                const now = new Date().getTime();
                const last = date ? new Date(date).getTime() : 0;
                const sevenDays = 7 * 24 * 60 * 60 * 1000;

                if (now - last > sevenDays) {
                    Alert.alert(
                        "Backup Required",
                        "You haven't backed up your clinical data in over a week. Please export a backup to ensure no data is lost.",
                        [
                            { text: "Later", style: "cancel" },
                            { text: "Go to Backup", onPress: () => router.push('/profile') }
                        ]
                    );
                }
            });
        }, [])
    );

    const handleShare = async () => {
        if (!isPro) {
            router.push('/paywall');
            return;
        }

        try {
            setIsGenerating(true);
            const userName = await AsyncStorage.getItem('userName') || 'Selected User';
            await generateMedicalReport(activities, period, { userName });
        } catch (error) {
            Alert.alert('Error', 'Failed to generate medical report. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    const getTitle = () => {
        switch (period) {
            case 'Day': return 'Daily Trends';
            case 'Week': return 'Weekly Trends';
            case 'Month': return 'Monthly Trends';
        }
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
            <View style={styles.header}>

                <Text style={[styles.headerTitle, { color: theme.text }]}>{getTitle()}</Text>
                <Pressable
                    onPress={handleShare}
                    disabled={isGenerating}
                    style={({ pressed }) => [
                        styles.iconButton,
                        { backgroundColor: theme.card, opacity: (pressed || isGenerating) ? 0.7 : 1 }
                    ]}
                >
                    {isGenerating ? (
                        <ActivityIndicator size="small" color={theme.primary} />
                    ) : (
                        <MaterialIcons name="ios-share" size={20} color={theme.primary} />
                    )}
                </Pressable>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <SegmentedControl
                    selected={period}
                    onSelect={(p) => {
                        if (p !== 'Day' && !isPro) {
                            router.push('/paywall');
                            return;
                        }
                        setPeriod(p);
                    }}
                />


                {/* Hydration Section */}
                <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: theme.text }]}>Hydration</Text>
                </View>

                <View style={styles.cardContainer}>
                    <HydrationTrend period={period} goal={dailyGoal} />
                </View>

                {/* Analytics & Insights Section */}
                <View style={[styles.sectionHeader, { marginTop: 24 }]}>
                    <Text style={[styles.sectionTitle, { color: theme.text }]}>Analytics & Insights</Text>
                </View>

                <View style={styles.cardContainer}>
                    <VoidingChart period={period} />
                    <InsightCard />
                    <BowelTrend period={period} />
                </View>

                <View style={{ height: 80 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 12,
        marginBottom: 8,
    },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    headerTitle: {
        fontSize: 18,
        fontFamily: 'Manrope_800ExtraBold',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
        marginTop: 8,
    },
    sectionTitle: {
        fontSize: 20,
        fontFamily: 'Manrope_700Bold',
        letterSpacing: -0.5,
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    badgeText: {
        fontSize: 10,
        fontFamily: 'Manrope_800ExtraBold',
        letterSpacing: 0.5,
    },
    cardContainer: {
        gap: 16,
    }
});
