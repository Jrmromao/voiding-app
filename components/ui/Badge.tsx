import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';

type Props = {
    label: string;
    icon?: string;
    color?: string; // Override color (default green)
};

export function Badge({ label, icon, color }: Props) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    // Default to success green if no color provided
    const baseColor = color || '#078812';

    return (
        <View style={[styles.container, { backgroundColor: baseColor + '15' }]}>
            {icon && <MaterialIcons name={icon as any} size={12} color={baseColor} />}
            <Text style={[styles.text, { color: baseColor }]}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        alignSelf: 'flex-start',
    },
    text: {
        fontSize: 11, // Standardized size (was 10 or 12)
        fontFamily: 'Manrope_700Bold', // Standardized weight
        letterSpacing: 0.2,
    }
});
