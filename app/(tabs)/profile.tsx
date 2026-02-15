import { View, Text, StyleSheet, ScrollView, Alert, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { SettingItem } from '@/components/Profile/SettingItem';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import * as DocumentPicker from 'expo-document-picker';
import { MaterialIcons } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUnit } from '@/context/UnitContext';
import { useActivity } from '@/context/ActivityContext';
import { router, useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

import { generateMedicalReport } from '@/utils/report';
import { usePro } from '@/context/ProContext';

export default function ProfileScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const { unitSystem, toggleUnitSystem } = useUnit();
    const { refreshActivities, seedDatabase, activities } = useActivity();

    const { isPro, restorePurchases, setProDebug } = usePro();
    const [name, setName] = useState('My Profile');
    const [lastBackupDate, setLastBackupDate] = useState<string | null>(null);


    const loadProfileData = useCallback(async () => {
        const n = await AsyncStorage.getItem('userName');
        if (n) setName(n);
        const enabled = await AsyncStorage.getItem('notificationsEnabled');
        if (enabled !== null) setNotificationsEnabled(enabled === 'true');
        const lastBackup = await AsyncStorage.getItem('lastBackupDate');
        setLastBackupDate(lastBackup);
    }, []);

    useFocusEffect(
        useCallback(() => {
            loadProfileData();
        }, [loadProfileData])
    );

    useEffect(() => {
        loadProfileData();
    }, [loadProfileData]);


    const handleGenerateReport = async () => {
        if (!isPro) {
            router.push('/paywall');
            return;
        }

        try {
            const userName = await AsyncStorage.getItem('userName') || 'Patient';
            await generateMedicalReport(activities, 'Clinical Overview', { userName });
        } catch (error) {
            Alert.alert('Error', 'Failed to generate report.');
        }
    };

    // ... (rest of functions)

    // ... (render)



    const handleExportData = async () => {
        try {
            // Get all real data from AsyncStorage
            const keys = [
                'activityLogs',
                'userName',
                'hydrationGoal',
                'unitSystem',
                'notificationsEnabled',
                'notificationFrequency',
                'hasOnboarded'
            ];
            const stores = await AsyncStorage.multiGet(keys);

            const backupData: Record<string, any> = {
                version: "1.0",
                exportDate: new Date().toISOString(),
                data: {}
            };

            stores.forEach(([key, value]) => {
                if (value) {
                    try {
                        backupData.data[key] = JSON.parse(value);
                    } catch {
                        backupData.data[key] = value;
                    }
                }
            });

            const fileName = `bladder_app_backup_${new Date().toISOString().split('T')[0]}.json`;
            const fileUri = (FileSystem as any).cacheDirectory + fileName;

            await FileSystem.writeAsStringAsync(fileUri, JSON.stringify(backupData, null, 2));

            if (await Sharing.isAvailableAsync()) {
                await Sharing.shareAsync(fileUri, {
                    mimeType: 'application/json',
                    dialogTitle: 'Export Backup',
                    UTI: 'public.json'
                });
                // Save last backup timestamp
                await AsyncStorage.setItem('lastBackupDate', new Date().toISOString());
                loadProfileData(); // Refresh UI
            } else {
                Alert.alert("Error", "Sharing is not available on this device");
            }
        } catch (error) {
            console.error(error);
            Alert.alert("Error", "Failed to export your data. Please try again.");
        }
    };

    const handleImportData = async () => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: 'application/json',
                copyToCacheDirectory: true,
            });

            if (result.canceled) return;

            const file = result.assets[0];
            const content = await FileSystem.readAsStringAsync(file.uri);
            const backup = JSON.parse(content);

            if (!backup.data || typeof backup.data !== 'object') {
                throw new Error("Invalid backup format");
            }

            // Restore each key
            const entries = Object.entries(backup.data);
            for (const [key, value] of entries) {
                const stringValue = typeof value === 'string' ? value : JSON.stringify(value);
                await AsyncStorage.setItem(key, stringValue);
            }

            // Refresh app state
            await refreshActivities();
            await loadProfileData();

            Alert.alert(
                "Success",
                "Your data has been restored successfully! Please restart the app if you don't see all changes immediately.",
                [{ text: "Great!", onPress: () => router.replace('/(tabs)') }]
            );
        } catch (error) {
            console.error(error);
            Alert.alert("Error", "Failed to import data. Make sure it's a valid backup file.");
        }
    };

    const handleClearData = () => {
        Alert.alert(
            "Clear All Data?",
            "This action cannot be undone. All your logs will be permanently deleted from this device.",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete Everything",
                    style: "destructive",
                    onPress: async () => {
                        await AsyncStorage.clear();
                        Alert.alert(
                            "Success",
                            "All data wiped. Redirecting to onboarding...",
                            [
                                { text: "OK", onPress: () => router.replace('/onboarding') }
                            ]
                        );
                    }
                }
            ]
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <View style={styles.avatarContainer}>
                        <Avatar size={80} name={name} imageUrl={undefined} />
                    </View>
                    <Text style={[styles.name, { color: theme.text }]}>{name}</Text>
                    <Badge label="Local Storage Only" icon="lock" color="#078812" />
                </View>

                {/* Settings Groups */}
                <View style={styles.section}>
                    <Text style={[styles.sectionHeader, { color: theme.secondaryText }]}>PREFERENCES</Text>
                    <View style={[styles.card, { backgroundColor: theme.card }]}>
                        <SettingItem
                            icon="notifications"
                            label="Reminders"
                            value={notificationsEnabled ? "Enabled" : "Disabled"}
                            onPress={() => router.push('/notification-settings')}
                        />
                        <SettingItem
                            icon="straighten"
                            label="Units"
                            value={unitSystem === 'metric' ? "Metric (ml)" : "Imperial (oz)"}
                            onPress={toggleUnitSystem}
                        />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionHeader, { color: theme.secondaryText }]}>CLINICAL REPORTS</Text>
                    <View style={[styles.card, { backgroundColor: theme.card }]}>
                        <SettingItem
                            icon="description"
                            label="Generate PDF Report"
                            onPress={handleGenerateReport}
                        />
                    </View>
                </View>

                <View style={styles.section}>
                    <View style={styles.sectionHeaderRow}>
                        <Text style={[styles.sectionHeader, { color: theme.secondaryText }]}>BACKUP & RESTORE</Text>
                        {(!lastBackupDate || (new Date().getTime() - new Date(lastBackupDate).getTime() > 7 * 24 * 60 * 60 * 1000)) && (
                            <View style={styles.warningBadge}>
                                <Text style={styles.warningText}>REQUIRED</Text>
                            </View>
                        )}
                    </View>
                    <View style={[styles.card, { backgroundColor: theme.card }]}>
                        <SettingItem
                            icon="cloud-upload"
                            label="Export Backup"
                            value={lastBackupDate ? `${new Date(lastBackupDate).toLocaleDateString()}` : "Never"}
                            onPress={handleExportData}
                        />
                        <SettingItem
                            icon="cloud-download"
                            label="Restore from Backup"
                            onPress={handleImportData}
                        />
                    </View>
                    <Text style={[styles.footerText, { color: theme.secondaryText }]}>
                        Manually save your clinical data to your preferred cloud storage or device to sync across phones.
                    </Text>
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionHeader, { color: theme.secondaryText }]}>DANGER ZONE</Text>
                    <View style={[styles.card, { backgroundColor: theme.card }]}>
                        <SettingItem
                            icon="delete-forever"
                            label="Clear All Data"
                            isDestructive
                            onPress={handleClearData}
                        />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionHeader, { color: theme.secondaryText }]}>ABOUT</Text>
                    <View style={[styles.card, { backgroundColor: theme.card }]}>
                        <SettingItem
                            icon="restore"
                            label="Restore Purchases"
                            onPress={restorePurchases}
                        />
                        <SettingItem
                            icon="info"
                            label="Version"
                            value="v0.1.0"
                            onPress={() => { }}
                        />
                    </View>
                </View>

                <View style={[styles.section, { opacity: 0.6 }]}>
                    <Text style={[styles.sectionHeader, { color: theme.secondaryText }]}>DEVELOPER</Text>
                    <View style={[styles.card, { backgroundColor: theme.card }]}>
                        <SettingItem
                            icon="science"
                            label="Populate Demo Data"
                            onPress={async () => {
                                Alert.alert(
                                    "Populate Demo Data?",
                                    "This will overwrite your existing data with realistic sample logs.",
                                    [
                                        { text: "Cancel", style: "cancel" },
                                        {
                                            text: "Populate",
                                            onPress: async () => {
                                                await seedDatabase();
                                                Alert.alert("Success", "Data populated. Check Dashboard.");
                                            }
                                        }
                                    ]
                                );
                            }}
                        />
                        <SettingItem
                            icon="admin-panel-settings"
                            label={`Debug: Pro Status (${isPro ? 'ACTIVE' : 'LOCKED'})`}
                            onPress={() => setProDebug(!isPro)}
                        />
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    avatarContainer: {
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    name: {
        fontSize: 24,
        fontFamily: 'Manrope_800ExtraBold',
        marginBottom: 8,
    },
    section: {
        marginBottom: 24,
    },
    sectionHeader: {
        fontSize: 12,
        fontFamily: 'Manrope_700Bold',
        marginBottom: 8,
        marginLeft: 16,
        letterSpacing: 0.5,
    },
    card: {
        borderRadius: 16,
        overflow: 'hidden',
    },
    footerText: {
        fontSize: 12,
        fontFamily: 'Manrope_500Medium',
        marginLeft: 16,
        marginTop: 8,
        lineHeight: 18,
    },
    sectionHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingRight: 16,
        marginBottom: 8,
    },
    warningBadge: {
        backgroundColor: '#FF3B30',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    warningText: {
        color: '#FFF',
        fontSize: 10,
        fontFamily: 'Manrope_800ExtraBold',
    }
});
