import { View, Text, StyleSheet, Pressable, ScrollView, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';

interface NotificationSchedule {
    enabled: boolean;
    times: string[]; // Array of time strings "HH:MM"
}

export default function NotificationSettingsScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [enabled, setEnabled] = useState(true);
    const [times, setTimes] = useState<string[]>(['09:00', '12:00', '15:00', '18:00']);
    const [showPicker, setShowPicker] = useState(false);
    const [editingIndex, setEditingIndex] = useState<number | null>(null);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        try {
            const settings = await AsyncStorage.getItem('notificationSchedule');
            if (settings) {
                const parsed: NotificationSchedule = JSON.parse(settings);
                setEnabled(parsed.enabled);
                setTimes(parsed.times);
            }
        } catch (error) {
            console.error('Failed to load notification settings', error);
        }
    };

    const saveSettings = async (newEnabled: boolean, newTimes: string[]) => {
        try {
            const settings: NotificationSchedule = {
                enabled: newEnabled,
                times: newTimes
            };
            await AsyncStorage.setItem('notificationSchedule', JSON.stringify(settings));
        } catch (error) {
            console.error('Failed to save notification settings', error);
        }
    };

    const handleToggle = async (value: boolean) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        setEnabled(value);
        await saveSettings(value, times);
    };

    const handleAddTime = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        const newTimes = [...times, '09:00'];
        setTimes(newTimes);
        saveSettings(enabled, newTimes);
    };

    const handleRemoveTime = (index: number) => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        const newTimes = times.filter((_, i) => i !== index);
        setTimes(newTimes);
        saveSettings(enabled, newTimes);
    };

    const handleEditTime = (index: number) => {
        setEditingIndex(index);
        setShowPicker(true);
    };

    const handleTimeChange = (event: any, selectedDate?: Date) => {
        if (Platform.OS === 'android') {
            setShowPicker(false);
        }

        if (selectedDate && editingIndex !== null) {
            const hours = selectedDate.getHours().toString().padStart(2, '0');
            const minutes = selectedDate.getMinutes().toString().padStart(2, '0');
            const timeString = `${hours}:${minutes}`;

            const newTimes = [...times];
            newTimes[editingIndex] = timeString;
            setTimes(newTimes);
            saveSettings(enabled, newTimes);

            if (Platform.OS === 'ios') {
                setShowPicker(false);
                setEditingIndex(null);
            }
        }
    };

    const parseTime = (timeString: string): Date => {
        const [hours, minutes] = timeString.split(':').map(Number);
        const date = new Date();
        date.setHours(hours, minutes, 0, 0);
        return date;
    };

    const formatTime = (timeString: string): string => {
        const [hours, minutes] = timeString.split(':').map(Number);
        const period = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours % 12 || 12;
        return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={styles.header}>
                <Pressable onPress={() => router.back()} style={styles.backButton}>
                    <MaterialIcons name="arrow-back" size={24} color={theme.text} />
                </Pressable>
                <Text style={[styles.title, { color: theme.text }]}>Notification Schedule</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={[styles.card, { backgroundColor: theme.card }]}>
                    <View style={styles.settingRow}>
                        <View style={styles.settingLeft}>
                            <MaterialIcons name="notifications-active" size={24} color={theme.primary} />
                            <View style={styles.settingText}>
                                <Text style={[styles.settingLabel, { color: theme.text }]}>Enable Reminders</Text>
                                <Text style={[styles.settingDescription, { color: theme.secondaryText }]}>
                                    Get notified to log your hydration
                                </Text>
                            </View>
                        </View>
                        <Switch
                            value={enabled}
                            onValueChange={handleToggle}
                            trackColor={{ false: theme.border, true: theme.primary }}
                            thumbColor="#fff"
                        />
                    </View>
                </View>

                {enabled && (
                    <>
                        <Text style={[styles.sectionTitle, { color: theme.secondaryText }]}>REMINDER TIMES</Text>

                        <View style={[styles.card, { backgroundColor: theme.card }]}>
                            {times.map((time, index) => (
                                <View key={index} style={styles.timeRow}>
                                    <Pressable
                                        onPress={() => handleEditTime(index)}
                                        style={styles.timeButton}
                                    >
                                        <MaterialIcons name="schedule" size={20} color={theme.primary} />
                                        <Text style={[styles.timeText, { color: theme.text }]}>
                                            {formatTime(time)}
                                        </Text>
                                    </Pressable>
                                    <Pressable
                                        onPress={() => handleRemoveTime(index)}
                                        style={styles.deleteButton}
                                    >
                                        <MaterialIcons name="close" size={20} color={theme.secondaryText} />
                                    </Pressable>
                                </View>
                            ))}
                        </View>

                        {times.length < 8 && (
                            <Pressable
                                onPress={handleAddTime}
                                style={[styles.addButton, { backgroundColor: theme.card, borderColor: theme.border }]}
                            >
                                <MaterialIcons name="add" size={24} color={theme.primary} />
                                <Text style={[styles.addButtonText, { color: theme.primary }]}>Add Reminder Time</Text>
                            </Pressable>
                        )}

                        <View style={[styles.infoCard, { backgroundColor: theme.card }]}>
                            <MaterialIcons name="info-outline" size={20} color={theme.primary} />
                            <Text style={[styles.infoText, { color: theme.secondaryText }]}>
                                You'll receive gentle reminders at these times to stay hydrated throughout the day.
                            </Text>
                        </View>
                    </>
                )}
            </ScrollView>

            {showPicker && editingIndex !== null && (
                <View style={styles.pickerContainer}>
                    <DateTimePicker
                        value={parseTime(times[editingIndex])}
                        mode="time"
                        is24Hour={false}
                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                        onChange={handleTimeChange}
                    />
                    {Platform.OS === 'ios' && (
                        <Pressable
                            onPress={() => {
                                setShowPicker(false);
                                setEditingIndex(null);
                            }}
                            style={[styles.doneButton, { backgroundColor: theme.primary }]}
                        >
                            <Text style={styles.doneButtonText}>Done</Text>
                        </Pressable>
                    )}
                </View>
            )}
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
    content: {
        padding: 16,
        gap: 16,
    },
    card: {
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        flex: 1,
    },
    settingText: {
        flex: 1,
    },
    settingLabel: {
        fontSize: 16,
        fontFamily: 'Manrope_700Bold',
        marginBottom: 2,
    },
    settingDescription: {
        fontSize: 13,
        fontFamily: 'Manrope_500Medium',
    },
    sectionTitle: {
        fontSize: 12,
        fontFamily: 'Manrope_700Bold',
        letterSpacing: 1,
        marginTop: 8,
        marginLeft: 4,
    },
    timeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.05)',
    },
    timeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        flex: 1,
    },
    timeText: {
        fontSize: 16,
        fontFamily: 'Manrope_600SemiBold',
    },
    deleteButton: {
        padding: 8,
    },
    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        padding: 16,
        borderRadius: 16,
        borderWidth: 2,
        borderStyle: 'dashed',
    },
    addButtonText: {
        fontSize: 16,
        fontFamily: 'Manrope_700Bold',
    },
    infoCard: {
        flexDirection: 'row',
        padding: 16,
        borderRadius: 12,
        gap: 12,
        marginTop: 8,
    },
    infoText: {
        flex: 1,
        fontSize: 13,
        fontFamily: 'Manrope_500Medium',
        lineHeight: 18,
    },
    pickerContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    doneButton: {
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 8,
    },
    doneButtonText: {
        color: '#fff',
        fontSize: 16,
        fontFamily: 'Manrope_700Bold',
    }
});
