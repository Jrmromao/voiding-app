import { View, Text, StyleSheet, SectionList, Pressable, Alert, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useActivity, ActivityItemProps } from '@/context/ActivityContext';
import { ActivityItem } from '@/components/Dashboard/ActivityItem';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { usePro } from '@/context/ProContext';

export default function ActivityLogScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const { activities, deleteActivity } = useActivity();
    const { isPro } = usePro();

    // Limit history for non-pro users to 3 days (72 hours)
    const FREE_HISTORY_LIMIT_HOURS = 72;
    const now = new Date();

    // Filter activities based on Pro status
    const filteredActivities = activities.filter(item => {
        if (isPro) return true;
        const itemDate = new Date(item.timestamp);
        const hoursDiff = (now.getTime() - itemDate.getTime()) / (1000 * 60 * 60);
        return hoursDiff <= FREE_HISTORY_LIMIT_HOURS;
    });

    const hasHiddenActivities = activities.length > filteredActivities.length;

    // Group activities by date
    const groupedActivities = filteredActivities.reduce((acc: { [key: string]: ActivityItemProps[] }, item) => {
        const date = new Date(item.timestamp).toLocaleDateString(undefined, {
            weekday: 'short', month: 'short', day: 'numeric'
        });
        if (!acc[date]) acc[date] = [];
        acc[date].push(item);
        return acc;
    }, {});

    const sections = Object.keys(groupedActivities).map(date => ({
        title: date,
        data: groupedActivities[date]
    }));

    const handleDelete = (item: ActivityItemProps) => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        Alert.alert(
            "Delete Log",
            `Are you sure you want to delete this ${item.title.toLowerCase()}?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        await deleteActivity(item.timestamp);
                        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                    }
                }
            ]
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={styles.header}>
                <Pressable onPress={() => router.back()} style={styles.backButton}>
                    <MaterialIcons name="arrow-back" size={24} color={theme.text} />
                </Pressable>
                <Text style={[styles.title, { color: theme.text }]}>Activity Log</Text>
                <View style={{ width: 40 }} />
            </View>


            <SectionList
                sections={sections}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <Pressable onLongPress={() => handleDelete(item)}>
                        <ActivityItem item={item} theme={theme} isDark={colorScheme === 'dark'} />
                    </Pressable>
                )}
                renderSectionHeader={({ section: { title } }) => (
                    <Text style={[styles.sectionHeader, { color: theme.secondaryText }]}>{title}</Text>
                )}
                contentContainerStyle={styles.listContent}
                ListFooterComponent={
                    hasHiddenActivities ? (
                        <View style={styles.lockedContainer}>
                            <Ionicons name="lock-closed" size={24} color={theme.secondaryText} style={{ marginBottom: 8 }} />
                            <Text style={[styles.lockedText, { color: theme.secondaryText }]}>
                                Older logs are locked
                            </Text>
                            <TouchableOpacity style={styles.upgradeButton} onPress={() => router.push('/paywall')}>
                                <Text style={styles.upgradeButtonText}>Access Full History</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <View style={{ height: 40 }} />
                    )
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={{ color: theme.secondaryText }}>No activity logged yet.</Text>
                    </View>
                }
                stickySectionHeadersEnabled={false}
            />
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
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.05)',
    },
    backButton: {
        padding: 8,
        marginLeft: -8,
        width: 40,
    },
    title: {
        fontSize: 18,
        fontFamily: 'Manrope_700Bold',
    },
    listContent: {
        padding: 16,
        gap: 8,
    },
    sectionHeader: {
        fontSize: 13,
        fontFamily: 'Manrope_700Bold',
        letterSpacing: 1,
        textTransform: 'uppercase',
        marginTop: 16,
        marginBottom: 8,
        marginLeft: 4,
    },
    emptyContainer: {
        alignItems: 'center',
        paddingTop: 40,
    },
    lockedContainer: {
        alignItems: 'center',
        paddingVertical: 32,
        backgroundColor: 'rgba(0,0,0,0.02)',
        borderRadius: 12,
        marginTop: 16,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: 'rgba(0,0,0,0.1)',
    },
    lockedText: {
        fontSize: 14,
        fontFamily: 'Manrope_600SemiBold',
        marginBottom: 16,
        textTransform: 'uppercase',
        letterSpacing: 1,
        opacity: 0.7,
    },
    upgradeButton: {
        backgroundColor: '#eebd2b',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 20,
    },
    upgradeButtonText: {
        color: '#000',
        fontFamily: 'Manrope_700Bold',
        fontSize: 14,
    }
});
