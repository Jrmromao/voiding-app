import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useMemo } from 'react';
import { useActivity } from '@/context/ActivityContext';
import { SimpleBarChart } from './SimpleBarChart';
import { useUnit } from '@/context/UnitContext';
import { parseVoidingAmount } from '@/utils/volume';

import { Period } from './SegmentedControl';


export function HydrationTrend({ period, goal = 2000 }: { period: Period, goal?: number }) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const isDark = colorScheme === 'dark';
    const { unitSystem } = useUnit();
    const { activities } = useActivity();

    const aggregatedData = useMemo(() => {
        const now = new Date();
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        // Filter water logs
        const waterLogs = activities.filter(a => a.type === 'water');

        let total = 0;
        let chartData: { value: number; label: string; frontColor: string }[] = [];
        let dateRange = '';
        const secondaryColor = 'rgba(238, 189, 43, 0.2)';

        if (period === 'Day') {
            // Day: Today's Intakes in 3h blocks
            const buckets = new Array(8).fill(0);
            const labels = ['3a', '6a', '9a', '12p', '3p', '6p', '9p', '12m'];

            waterLogs.forEach(log => {
                const logDate = new Date(log.timestamp);
                if (logDate >= startOfDay) {
                    const amount = parseVoidingAmount(log.amount);
                    total += amount;
                    const hour = logDate.getHours();
                    const bucketIndex = Math.floor(hour / 3);
                    if (bucketIndex < 8) buckets[bucketIndex] += amount;
                }
            });

            chartData = buckets.map((val, idx) => ({
                value: val,
                label: labels[idx],
                frontColor: val > 0 ? theme.primary : secondaryColor
            }));

            dateRange = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

        } else if (period === 'Week') {
            // Last 7 days
            const buckets = new Array(7).fill(0);
            const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
            const msPerDay = 24 * 60 * 60 * 1000;
            const chartLabels = new Array(7).fill('');

            // Initialize chart labels
            for (let i = 0; i < 7; i++) {
                const day = new Date(now.getTime() - ((6 - i) * msPerDay));
                chartLabels[i] = dayLabels[day.getDay()];
            }

            waterLogs.forEach(log => {
                const logDate = new Date(log.timestamp);
                // Normalize both dates to start of day for comparison
                const logDayStart = new Date(logDate.getFullYear(), logDate.getMonth(), logDate.getDate());
                const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

                const diffTime = todayStart.getTime() - logDayStart.getTime();
                const diffDays = Math.floor(diffTime / msPerDay);

                if (diffDays >= 0 && diffDays < 7) {
                    const amount = parseVoidingAmount(log.amount);
                    const bucketIdx = 6 - diffDays;
                    buckets[bucketIdx] += amount;
                }
            });

            chartData = buckets.map((val, idx) => ({
                value: val,
                label: chartLabels[idx],
                frontColor: val > 0 ? theme.primary : secondaryColor
            }));

            // Average per day for display
            total = buckets.reduce((a, b) => a + b, 0) / 7;

            const startDate = new Date(now.getTime() - (6 * msPerDay));
            dateRange = `${startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;

        } else if (period === 'Month') {
            // Last 4 weeks
            const buckets = new Array(4).fill(0);
            const msPerWeek = 7 * 24 * 60 * 60 * 1000;

            waterLogs.forEach(log => {
                const logDate = new Date(log.timestamp);
                const diffTime = now.getTime() - logDate.getTime();
                const diffWeeks = Math.floor(diffTime / msPerWeek);
                if (diffWeeks >= 0 && diffWeeks < 4) {
                    const amount = parseVoidingAmount(log.amount);
                    const bucketIdx = 3 - diffWeeks;
                    buckets[bucketIdx] += amount;
                }
            });

            // Show average per day for each week
            chartData = buckets.map((val, idx) => ({
                value: val / 7,
                label: `W${idx + 1}`,
                frontColor: val > 0 ? theme.primary : secondaryColor
            }));

            total = buckets.reduce((a, b) => a + b, 0) / 28;

            const startDate = new Date(now.getTime() - (27 * 24 * 60 * 60 * 1000));
            dateRange = `${startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
        }

        // Ensure all values are valid numbers
        chartData = chartData.map(item => ({
            value: Math.max(0, item.value || 0),
            label: item.label,
            frontColor: item.frontColor
        }));

        return { total, chartData, dateRange };
    }, [activities, period, theme.primary]);

    const displayAmount = Math.round(aggregatedData.total);
    const goalMet = displayAmount >= goal;
    const percentage = Math.round((displayAmount / goal) * 100);

    const displayValue = unitSystem === 'metric'
        ? (displayAmount / 1000).toFixed(1)
        : Math.round(displayAmount * 0.033814).toString();
    const displayUnit = unitSystem === 'metric' ? 'L' : 'oz';


    return (
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.header}>
                <View>
                    <Text style={[styles.sectionTitle, { color: theme.primary }]}>AVERAGE INTAKE</Text>
                    <View style={styles.statsRow}>
                        <Text style={[styles.bigNumber, { color: theme.text }]}>
                            {displayValue}<Text style={[styles.unit, { color: theme.secondaryText }]}>{displayUnit}</Text>
                        </Text>
                        <View style={styles.badge}>
                            {goalMet ? (
                                <MaterialIcons name="check-circle" size={14} color="#078812" />
                            ) : (
                                <Text style={[styles.badgeText, { color: theme.secondaryText, fontSize: 12 }]}>{percentage}% of Goal</Text>
                            )}
                            {goalMet && <Text style={[styles.badgeText, { color: '#078812', fontSize: 12, marginLeft: 4 }]}>Goal Met</Text>}
                        </View>
                    </View>
                    <Text style={[styles.dateRange, { color: theme.secondaryText }]}>{aggregatedData.dateRange}</Text>
                </View>
            </View>

            <View style={styles.chartContainer}>
                {aggregatedData.chartData.length > 0 ? (
                    <SimpleBarChart
                        data={aggregatedData.chartData}
                        barWidth={22}
                        spacing={12}
                        height={120}
                        labelColor={theme.secondaryText}
                    />
                ) : (
                    <Text style={{ color: theme.secondaryText, textAlign: 'center', padding: 20 }}>
                        No data available
                    </Text>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 24,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 2,
        borderWidth: 1,
    },
    header: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 12,
        fontFamily: 'Manrope_700Bold',
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 8,
    },
    bigNumber: {
        fontSize: 42,
        fontFamily: 'Manrope_800ExtraBold',
        lineHeight: 48,
        letterSpacing: -1,
    },
    unit: {
        fontSize: 20,
        fontFamily: 'Manrope_700Bold',
        marginLeft: 2,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },
    badgeText: {
        fontSize: 14,
        fontFamily: 'Manrope_700Bold',
    },
    dateRange: {
        fontSize: 12,
        fontFamily: 'Manrope_500Medium',
        marginTop: 4,
    },
    chartContainer: {
        alignItems: 'center',
        marginLeft: -10, // Adjust for chart padding
    }
});
