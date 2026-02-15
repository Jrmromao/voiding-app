import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { PieChart } from 'react-native-gifted-charts';

export function VolumeDistribution() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const pieData = [
        { value: 30, color: theme.primary, text: '30%', focused: true }, // Medium (Primary)
        { value: 20, color: theme.secondaryText, text: '20%' }, // Large
        { value: 50, color: '#eebd2b60', text: '50%' }, // Small (Lighter primary)
    ];

    return (
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.text }]}>Volume Insights</Text>
            </View>

            <View style={styles.content}>
                <PieChart
                    data={pieData}
                    donut
                    radius={60}
                    innerRadius={40}
                    textSize={10}
                    textColor={theme.text}
                    focusOnPress
                    isAnimated
                />

                <View style={styles.legend}>
                    <View style={styles.legendItem}>
                        <View style={[styles.dot, { backgroundColor: '#eebd2b60' }]} />
                        <Text style={[styles.legendText, { color: theme.text }]}>Small (50%)</Text>
                    </View>
                    <View style={styles.legendItem}>
                        <View style={[styles.dot, { backgroundColor: theme.primary }]} />
                        <Text style={[styles.legendText, { color: theme.text }]}>Medium (30%)</Text>
                    </View>
                    <View style={styles.legendItem}>
                        <View style={[styles.dot, { backgroundColor: theme.secondaryText }]} />
                        <Text style={[styles.legendText, { color: theme.text }]}>Large (20%)</Text>
                    </View>
                </View>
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
    },
    title: {
        fontSize: 16,
        fontFamily: 'Manrope_700Bold',
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
    },
    legend: {
        gap: 8,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    legendText: {
        fontSize: 12,
        fontFamily: 'Manrope_500Medium',
    }
});
