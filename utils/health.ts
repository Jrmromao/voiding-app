import AppleHealthKit, {
    HealthValue,
    HealthKitPermissions,
} from 'react-native-health';
import {
    initialize as initHealthConnect,
    requestPermission,
    readRecords,
    insertRecords,
} from 'react-native-health-connect';
import { Platform } from 'react-native';

const IOS_PERMISSIONS: HealthKitPermissions = {
    permissions: {
        read: [AppleHealthKit.Constants.Permissions.Water],
        write: [AppleHealthKit.Constants.Permissions.Water],
    },
};

let isInitialized = false;

// Check if native modules are available (will be undefined in Expo Go)
const isHealthKitAvailable = Platform.OS === 'ios' && AppleHealthKit?.initHealthKit;
const isHealthConnectAvailable = Platform.OS === 'android' && initHealthConnect;

export const initHealthKit = async (): Promise<boolean> => {
    if (Platform.OS === 'ios') {
        if (!isHealthKitAvailable) {
            console.log('[HealthKit] Not available - running in Expo Go or module not linked');
            return false;
        }

        return new Promise((resolve, reject) => {
            try {
                AppleHealthKit.initHealthKit(IOS_PERMISSIONS, (error: string) => {
                    if (error) {
                        console.warn('[HealthKit] Cannot grant permissions:', error);
                        resolve(false);
                        return;
                    }
                    isInitialized = true;
                    resolve(true);
                });
            } catch (error) {
                console.warn('[HealthKit] Init error:', error);
                resolve(false);
            }
        });
    } else if (Platform.OS === 'android') {
        if (!isHealthConnectAvailable) {
            console.log('[Health Connect] Not available - running in Expo Go or module not linked');
            return false;
        }

        try {
            const initialized = await initHealthConnect();
            if (!initialized) return false;

            await requestPermission([
                { accessType: 'read', recordType: 'Hydration' },
                { accessType: 'write', recordType: 'Hydration' },
            ]);
            return true;
        } catch (error) {
            console.warn('[Health Connect] Init failed:', error);
            return false;
        }
    }
    return false;
};

export const saveHealthWater = async (amountMl: number) => {
    if (Platform.OS === 'ios') {
        if (!isHealthKitAvailable || !isInitialized) return;

        const options = {
            value: amountMl / 1000,
            unit: 'liter' as any,
            startDate: new Date().toISOString(),
        };

        try {
            AppleHealthKit.saveWater(options, (err: Object, result: Object) => {
                if (err) {
                    console.warn('[HealthKit] Error saving water:', err);
                    return;
                }
                // Saved successfully
            });
        } catch (error) {
            console.warn('[HealthKit] Save error:', error);
        }
    } else if (Platform.OS === 'android') {
        if (!isHealthConnectAvailable) return;

        try {
            await insertRecords([
                {
                    recordType: 'Hydration',
                    volume: { value: amountMl / 1000, unit: 'liters' },
                    startTime: new Date().toISOString(),
                    endTime: new Date().toISOString(),
                },
            ]);
        } catch (error) {
            console.warn('[Health Connect] Save failed:', error);
        }
    }
};

export const getTodayWater = async (): Promise<number> => {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
    const endOfDay = now.toISOString();

    if (Platform.OS === 'ios') {
        if (!isHealthKitAvailable || !isInitialized) return 0;

        return new Promise((resolve) => {
            const options = {
                startDate: startOfDay,
                endDate: endOfDay,
                includeManuallyAdded: true,
            };

            try {
                AppleHealthKit.getWater(options, (err: Object, results: any) => {
                    if (err || !results || !Array.isArray(results)) {
                        console.warn('[HealthKit] Error fetching water:', err);
                        resolve(0);
                        return;
                    }

                    // Sum all samples for today (values are in liters)
                    const totalLiters = results.reduce((sum: number, sample: any) => sum + (sample.value || 0), 0);

                    // Return valid number (Liters -> ml)
                    resolve(Math.round(totalLiters * 1000));
                });
            } catch (error) {
                console.warn('[HealthKit] Read error:', error);
                resolve(0);
            }
        });
    } else if (Platform.OS === 'android') {
        if (!isHealthConnectAvailable) return 0;

        try {
            const response = await readRecords('Hydration', {
                timeRangeFilter: {
                    operator: 'between',
                    startTime: startOfDay,
                    endTime: endOfDay,
                },
            });

            const totalLiters = response.records.reduce((sum: number, record: any) => sum + (record.volume?.value || 0), 0);
            return Math.round(totalLiters * 1000);
        } catch (error) {
            console.warn('[Health Connect] Read failed:', error);
            return 0;
        }
    }
    return 0;
};
