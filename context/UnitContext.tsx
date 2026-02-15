import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type UnitSystem = 'metric' | 'imperial';

interface UnitContextType {
    unitSystem: UnitSystem;
    toggleUnitSystem: () => void;
    formatVolume: (ml: number) => string;
}

const UnitContext = createContext<UnitContextType | undefined>(undefined);

export function UnitProvider({ children }: { children: React.ReactNode }) {
    const [unitSystem, setUnitSystem] = useState<UnitSystem>('metric');

    useEffect(() => {
        // Load saved preference
        AsyncStorage.getItem('unitSystem').then((saved) => {
            if (saved === 'metric' || saved === 'imperial') {
                setUnitSystem(saved);
            }
        });
    }, []);

    const toggleUnitSystem = async () => {
        const newSystem = unitSystem === 'metric' ? 'imperial' : 'metric';
        setUnitSystem(newSystem);
        await AsyncStorage.setItem('unitSystem', newSystem);
    };

    const formatVolume = (ml: number): string => {
        if (unitSystem === 'metric') {
            if (ml >= 1000) return `${(ml / 1000).toFixed(1)}L`;
            return `${Math.round(ml)}ml`;
        } else {
            // 1 ml = 0.033814 oz
            const oz = ml * 0.033814;
            return `${Math.round(oz)}oz`;
        }
    };

    return (
        <UnitContext.Provider value={{ unitSystem, toggleUnitSystem, formatVolume }}>
            {children}
        </UnitContext.Provider>
    );
}

export function useUnit() {
    const context = useContext(UnitContext);
    if (context === undefined) {
        throw new Error('useUnit must be used within a UnitProvider');
    }
    return context;
}
