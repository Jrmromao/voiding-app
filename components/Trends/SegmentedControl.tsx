import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import * as Haptics from 'expo-haptics';


export type Period = 'Day' | 'Week' | 'Month';

interface Props {
    selected: Period;
    onSelect: (period: Period) => void;
}

export function SegmentedControl({ selected, onSelect }: Props) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const handlePress = (period: Period) => {
        Haptics.selectionAsync();
        onSelect(period);
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.card }]}>
            {(['Day', 'Week', 'Month'] as Period[]).map((period) => {
                const isSelected = selected === period;
                return (
                    <Pressable
                        key={period}
                        onPress={() => handlePress(period)}
                        style={[
                            styles.segment,
                            isSelected && { backgroundColor: theme.primary, shadowOpacity: 0.1 }
                        ]}
                    >
                        <Text style={[
                            styles.text,
                            {
                                color: isSelected ? '#fff' : theme.secondaryText,
                                fontFamily: isSelected ? 'Manrope_700Bold' : 'Manrope_600SemiBold'
                            }
                        ]}>
                            {period}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: 4,
        borderRadius: 12,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    segment: {
        flex: 1,
        paddingVertical: 8,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0,
        shadowRadius: 2,
    },
    text: {
        fontSize: 13,
    }
});
