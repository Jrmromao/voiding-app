import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Colors } from '@/constants/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import { useActivity } from '@/context/ActivityContext';
import { ActivityItem } from './ActivityItem';

export function RecentActivity() {
    const router = useRouter();
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const { activities } = useActivity();

    // Show only the top 3 most recent activities
    const recentActivities = activities.slice(0, 3);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Activity</Text>
                <Pressable onPress={() => router.push('/activity-log')}>
                    <Text style={[styles.viewAll, { color: theme.primary }]}>View All</Text>
                </Pressable>
            </View>
            <View style={styles.list}>
                {recentActivities.length > 0 ? (
                    recentActivities.map((item, index) => (
                        <ActivityItem key={index} item={item} theme={theme} isDark={colorScheme === 'dark'} />
                    ))
                ) : (
                    <View style={styles.emptyContainer}>
                        <View style={[styles.emptyIcon, { backgroundColor: theme.card }]}>
                            <MaterialIcons name="history-toggle-off" size={32} color={theme.secondaryText} />
                        </View>
                        <Text style={[styles.emptyText, { color: theme.secondaryText }]}>No activity today</Text>
                        <Text style={[styles.emptySubtext, { color: theme.secondaryText }]}>Logs will appear here</Text>
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 32,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontFamily: 'Manrope_800ExtraBold',
        letterSpacing: -0.5,
    },
    viewAll: {
        fontSize: 13,
        fontFamily: 'Manrope_700Bold',
    },
    list: {
        gap: 2, // styles handled in item component mostly
    },
    emptyContainer: {
        alignItems: 'center',
        paddingVertical: 32,
        gap: 8,
    },
    emptyIcon: {
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    emptyText: {
        fontSize: 16,
        fontFamily: 'Manrope_700Bold',
    },
    emptySubtext: {
        fontSize: 14,
        fontFamily: 'Manrope_500Medium',
    }
});
