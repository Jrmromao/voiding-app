import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface BarData {
    value: number;
    label: string;
    frontColor: string;
}

interface SimpleBarChartProps {
    data: BarData[];
    height?: number;
    barWidth?: number;
    spacing?: number;
    labelColor?: string;
}

export function SimpleBarChart({
    data,
    height = 120,
    barWidth = 24,
    spacing = 16,
    labelColor = '#666'
}: SimpleBarChartProps) {
    // Find max value for scaling
    const maxValue = Math.max(...data.map(d => d.value), 1);

    return (
        <View style={styles.container}>
            <View style={[styles.chartArea, { height, width: '100%', paddingHorizontal: 4 }]}>
                {data.map((item, index) => {
                    const barHeight = Math.max((item.value / maxValue) * (height - 10), 3);
                    const isActive = item.value > 0;

                    return (
                        <View key={index} style={styles.flexItem}>
                            <View style={styles.barWrapper}>
                                {isActive ? (
                                    <LinearGradient
                                        colors={[item.frontColor, item.frontColor + 'CC']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 0, y: 1 }}
                                        style={[
                                            styles.bar,
                                            {
                                                height: barHeight,
                                                width: barWidth,
                                            }
                                        ]}
                                    />
                                ) : (
                                    <View
                                        style={[
                                            styles.bar,
                                            styles.inactiveBar,
                                            {
                                                height: 4,
                                                width: barWidth,
                                                backgroundColor: item.frontColor,
                                            }
                                        ]}
                                    />
                                )}
                            </View>
                        </View>
                    );
                })}
            </View>
            <View style={[styles.labelsContainer, { width: '100%', paddingHorizontal: 4 }]}>
                {data.map((item, index) => (
                    <View key={index} style={styles.flexItem}>
                        <Text
                            numberOfLines={1}
                            style={[
                                styles.label,
                                { color: labelColor, textAlign: 'center' }
                            ]}
                        >
                            {item.label}
                        </Text>
                    </View>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        alignItems: 'center',
        paddingVertical: 10,
    },
    chartArea: {
        flexDirection: 'row',
        alignItems: 'flex-end',
    },
    flexItem: {
        flex: 1,
        alignItems: 'center',
    },
    barWrapper: {
        height: '100%',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    bar: {
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    inactiveBar: {
        opacity: 0.15,
        shadowOpacity: 0,
        elevation: 0,
    },
    labelsContainer: {
        flexDirection: 'row',
        marginTop: 12,
    },
    label: {
        fontSize: 10,
        fontFamily: 'Manrope_600SemiBold',
        width: '140%', // Allow label to be wider than the bar container if needed
    }
});
