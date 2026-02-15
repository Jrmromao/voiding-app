import React, { createContext, useContext, useEffect, useState } from 'react';
import Purchases, { CustomerInfo, PurchasesPackage } from 'react-native-purchases';
import { Platform, Alert } from 'react-native';

// TODO: Replace with your actual RevenueCat API Keys
const API_KEYS = {
    apple: "appl_test_MqcmhttIznLRGVgAKKamRrMuaDB",
    google: "goog_exclude"
};

// Identifier for your entitlement in RevenueCat
const ENTITLEMENT_ID = 'pro';

interface ProContextType {
    isPro: boolean;
    currentPackage: PurchasesPackage | null;
    purchasePro: () => Promise<void>;
    restorePurchases: () => Promise<void>;
    isLoading: boolean;
    setProDebug: (status: boolean) => void;
}

const ProContext = createContext<ProContextType | undefined>(undefined);

export function ProProvider({ children }: { children: React.ReactNode }) {
    const [isPro, setIsPro] = useState(false); // Default to locked
    const [currentPackage, setCurrentPackage] = useState<PurchasesPackage | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const init = async () => {
            try {
                // Only configure if we have a key (prevents crash in dev without keys)
                if (API_KEYS.apple.includes('Replace') && Platform.OS === 'ios') {
                    console.warn("RevenueCat API Key not set. Pro features disabled.");
                    setIsLoading(false);
                    return;
                }

                if (Platform.OS === 'ios') {
                    await Purchases.configure({ apiKey: API_KEYS.apple });
                } else if (Platform.OS === 'android') {
                    await Purchases.configure({ apiKey: API_KEYS.google });
                }

                // Check initial status
                const customerInfo = await Purchases.getCustomerInfo();
                checkEntitlements(customerInfo);

                // Fetch offerings
                const offerings = await Purchases.getOfferings();
                if (offerings.current && offerings.current.availablePackages.length > 0) {
                    setCurrentPackage(offerings.current.availablePackages[0]);
                }
            } catch (e) {
                console.log("RevenueCat Init Error", e);
            } finally {
                setIsLoading(false);
            }
        };

        // Initialize only if not executed on web (RevenueCat is native only)
        if (Platform.OS !== 'web') {
            init();
        } else {
            setIsLoading(false);
        }
    }, []);

    const checkEntitlements = (customerInfo: CustomerInfo) => {
        if (customerInfo.entitlements.active[ENTITLEMENT_ID]) {
            setIsPro(true);
        } else {
            setIsPro(false);
        }
    };

    const purchasePro = async () => {
        if (!currentPackage) {
            Alert.alert("Purchase Error", "No subscription functionality configured yet. Please check your internet or configuration.");
            return;
        }
        try {
            const { customerInfo } = await Purchases.purchasePackage(currentPackage);
            checkEntitlements(customerInfo);
        } catch (e: any) {
            if (!e.userCancelled) {
                Alert.alert("Purchase Error", e.message);
            }
        }
    };

    const restorePurchases = async () => {
        try {
            const customerInfo = await Purchases.restorePurchases();
            checkEntitlements(customerInfo);
            if (customerInfo.entitlements.active[ENTITLEMENT_ID]) {
                Alert.alert("Success", "Purchases restored!");
            } else {
                Alert.alert("Info", "No active subscription found to restore.");
            }
        } catch (e: any) {
            Alert.alert("Error", e.message);
        }
    };

    const setProDebug = (status: boolean) => {
        setIsPro(status);
        Alert.alert("Debug Mode", `Pro status manually set to: ${status ? 'ACTIVE' : 'INACTIVE'}`);
    };

    return (
        <ProContext.Provider value={{ isPro, currentPackage, purchasePro, restorePurchases, isLoading, setProDebug }}>
            {children}
        </ProContext.Provider>
    );
}

export function usePro() {
    const context = useContext(ProContext);
    if (context === undefined) {
        throw new Error('usePro must be used within a ProProvider');
    }
    return context;
}
