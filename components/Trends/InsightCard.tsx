import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';

export function InsightCard() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    // Reference uses dark bg for insight card specifically: bg-[#221c10] text-white
    // We will follow the reference design exactly for this specific card

    return (
        <View style={[styles.container, { backgroundColor: '#221c10' }]}>
            <View style={[styles.iconContainer, { backgroundColor: Colors.light.primary }]}>
                <MaterialIcons name="tips-and-updates" size={20} color="#fff" />
            </View>
            <View style={styles.content}>
                <Text style={styles.title}>Optimal Balance</Text>
                <Text style={styles.description}>
                    Your hydration timing matches your natural cycle this week. Great consistency!
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 16,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 4,
    },
    iconContainer: {
        padding: 8,
        borderRadius: 999,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
        gap: 4,
    },
    title: {
        color: '#fff',
        fontSize: 14,
        fontFamily: 'Manrope_700Bold',
    },
    description: {
        color: '#ccc',
        fontSize: 12,
        fontFamily: 'Manrope_500Medium',
        lineHeight: 18,
    }
});
