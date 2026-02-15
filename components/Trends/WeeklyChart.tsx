import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Period } from './SegmentedControl';
import { useActivity } from '@/context/ActivityContext';
import { useMemo } from 'react';
import { SimpleBarChart } from './SimpleBarChart';

export function VoidingChart({ period }: { period: Period }) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const { activities } = useActivity();

    const aggregation = useMemo(() => {
        const now = new Date();
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        // Filter voiding logs
        const voidLogs = activities.filter(a => a.type === 'voiding');

        let total = 0;
        let chartData: { value: number; label: string; frontColor: string }[] = [];

        if (period === 'Day') {
            const buckets = new Array(8).fill(0);
            const displayLabels = ['3a', '6a', '9a', '12p', '3p', '6p', '9p', '12m'];

            voidLogs.forEach(log => {
                const logDate = new Date(log.timestamp);
                if (logDate >= startOfDay) {
                    total++;
                    const hour = logDate.getHours();
                    const bucketIndex = Math.floor(hour / 3);
                    if (bucketIndex < 8) buckets[bucketIndex]++;
                }
            });

            chartData = buckets.map((val, idx) => ({
                value: val,
                label: displayLabels[idx],
                frontColor: theme.primary
            }));

        } else if (period === 'Week') {
            const buckets = new Array(7).fill(0);
            const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
            const msPerDay = 24 * 60 * 60 * 1000;
            const chartLabels = new Array(7).fill('');

            for (let i = 0; i < 7; i++) {
                const day = new Date(now.getTime() - ((6 - i) * msPerDay));
                chartLabels[i] = dayLabels[day.getDay()];
            }

            voidLogs.forEach(log => {
                const logDate = new Date(log.timestamp);
                const logDayStart = new Date(logDate.getFullYear(), logDate.getMonth(), logDate.getDate());
                const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

                const diffTime = todayStart.getTime() - logDayStart.getTime();
                const diffDays = Math.floor(diffTime / msPerDay);

                if (diffDays >= 0 && diffDays < 7) {
                    total++;
                    const bucketIdx = 6 - diffDays;
                    buckets[bucketIdx]++;
                }
            });

            chartData = buckets.map((val, idx) => ({
                value: val,
                label: chartLabels[idx],
                frontColor: theme.primary
            }));

        } else {
            // Month
            const buckets = new Array(4).fill(0);
            const msPerWeek = 7 * 24 * 60 * 60 * 1000;

            voidLogs.forEach(log => {
                const diffTime = now.getTime() - new Date(log.timestamp).getTime();
                const diffWeeks = Math.floor(diffTime / msPerWeek);
                if (diffWeeks >= 0 && diffWeeks < 4) {
                    total++;
                    const bucketIdx = 3 - diffWeeks;
                    buckets[bucketIdx]++;
                }
            });
            chartData = buckets.map((val, idx) => ({
                value: val,
                label: `W${idx + 1}`,
                frontColor: theme.primary
            }));
        }

        return { total, chartData };
    }, [activities, period, theme.primary]);

    const titlePrefix = period === 'Day' ? 'Daily' : period === 'Week' ? 'Weekly' : 'Monthly';

    let subtext = "";
    if (period === 'Day') {
        subtext = `Total: ${aggregation.total} voids`;
    } else if (period === 'Week') {
        const avg = (aggregation.total / 7).toFixed(1);
        subtext = `Avg: ${avg} voids/day`;
    } else {
        const avg = (aggregation.total / 28).toFixed(1);
        subtext = `Avg: ${avg} voids/day`;
    }

    return (
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.text }]}>{titlePrefix} Frequency</Text>
                <Text style={[styles.subtitle, { color: theme.secondaryText }]}>{subtext}</Text>
            </View>

            <View style={styles.chartContainer}>
                <SimpleBarChart
                    data={aggregation.chartData}
                    barWidth={22}
                    spacing={12}
                    height={100}
                    labelColor={theme.secondaryText}
                />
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
        marginBottom: 20,
    },
    title: {
        fontSize: 16,
        fontFamily: 'Manrope_700Bold',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 12,
        fontFamily: 'Manrope_500Medium',
    },
    chartContainer: {
        alignItems: 'center',
    }
});
