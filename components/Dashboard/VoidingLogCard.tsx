import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Colors } from '@/constants/theme';
import { MaterialIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useColorScheme } from '@/hooks/use-color-scheme';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withSequence, withTiming } from 'react-native-reanimated';
import { useState } from 'react';

type VoidingSize = 'small' | 'medium' | 'large';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useActivity } from '@/context/ActivityContext';
import { getVolumeEstimate } from '@/utils/volume';

// ...

export function VoidingLogCard() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const [lastLogged, setLastLogged] = useState<VoidingSize | null>(null);
    const [lastBowelLogged, setLastBowelLogged] = useState<string | null>(null);

    const { addActivity } = useActivity();

    const handlePress = async (size: VoidingSize) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setLastLogged(size);

        // Reset confirmation after 2 seconds
        setTimeout(() => setLastLogged(null), 2000);

        // Get volume estimate
        const volumeMl = getVolumeEstimate(size);

        // Persist log via Context
        await addActivity({
            type: 'voiding',
            title: 'Voiding Log',
            amount: `${volumeMl}ml`, // Store as volume estimate
            tag: size.toUpperCase(),
            tagColor: size === 'medium' ? 'green' : 'textSecondary',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            timestamp: new Date().toISOString()
        });
    };

    const handleBowelPress = async (type: string) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        setLastBowelLogged(type);

        // Reset confirmation after 2 seconds
        setTimeout(() => setLastBowelLogged(null), 2000);

        await addActivity({
            type: 'bowel',
            title: 'Bowel Movement',
            amount: type,
            tag: type.toUpperCase(),
            tagColor: type === 'Normal' ? 'green' : (type === 'Hard' ? 'textSecondary' : 'primary'),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            timestamp: new Date().toISOString()
        });
    };

    const renderBowelButton = (type: string, label: string, iconSize: number) => {
        const scale = useSharedValue(1);
        const animatedStyle = useAnimatedStyle(() => ({
            transform: [{ scale: scale.value }],
        }));

        const isSelected = lastBowelLogged === type;

        return (
            <Animated.View style={[styles.buttonWrapper, animatedStyle]}>
                <Pressable
                    onPress={() => handleBowelPress(type)}
                    onPressIn={() => (scale.value = withSpring(0.95))}
                    onPressOut={() => (scale.value = withSpring(1))}
                    style={[
                        styles.button,
                        {
                            backgroundColor: isSelected ? theme.primary : theme.card,
                            borderColor: theme.border,
                            height: 80,
                        }
                    ]}
                >
                    <MaterialIcons
                        name="layers"
                        size={iconSize}
                        color={isSelected ? '#fff' : theme.tint}
                    />
                    <Text style={[styles.buttonLabel, { color: isSelected ? '#fff' : theme.text }]}>
                        {isSelected ? 'Saved!' : label}
                    </Text>
                </Pressable>
            </Animated.View>
        );
    };

    const renderButton = (size: VoidingSize, label: string, iconSize: number, volumeRange: string) => {
        const scale = useSharedValue(1);

        const animatedStyle = useAnimatedStyle(() => ({
            transform: [{ scale: scale.value }],
        }));

        const isSelected = lastLogged === size;

        return (
            <Animated.View style={[styles.buttonWrapper, animatedStyle]}>
                <Pressable
                    onPress={() => handlePress(size)}
                    onPressIn={() => (scale.value = withSpring(0.95))}
                    onPressOut={() => (scale.value = withSpring(1))}
                    style={[
                        styles.button,
                        {
                            backgroundColor: isSelected ? theme.primary : theme.card,
                            borderColor: theme.border,
                        }
                    ]}
                >
                    <MaterialIcons
                        name="water-drop"
                        size={iconSize}
                        color={isSelected ? '#fff' : theme.tint}
                    />
                    <Text style={[
                        styles.buttonLabel,
                        { color: isSelected ? '#fff' : theme.text }
                    ]}>
                        {isSelected ? 'Saved!' : label}
                    </Text>
                    {!isSelected && (
                        <Text style={[styles.volumeLabel, { color: theme.secondaryText }]}>
                            {volumeRange}
                        </Text>
                    )}
                </Pressable>
            </Animated.View>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.text }]}>Log Output</Text>
                <MaterialIcons name="fact-check" size={20} color={theme.icon} />
            </View>

            <Text style={[styles.sectionLabel, { color: theme.secondaryText }]}>VOID</Text>
            <View style={styles.buttonRow}>
                {renderButton('small', 'Small', 20, '50-150ml')}
                {renderButton('medium', 'Medium', 28, '150-300ml')}
                {renderButton('large', 'Large', 36, '300-500ml')}
            </View>

            <View style={styles.divider} />

            <Text style={[styles.sectionLabel, { color: theme.secondaryText }]}>BOWEL</Text>
            <View style={styles.buttonRow}>
                {renderBowelButton('Hard', 'Hard', 24)}
                {renderBowelButton('Normal', 'Normal', 28)}
                {renderBowelButton('Soft', 'Soft', 24)}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 12,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 4,
    },
    title: {
        fontSize: 18,
        fontFamily: 'Manrope_700Bold',
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    buttonWrapper: {
        flex: 1,
    },
    button: {
        height: 100,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        gap: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    buttonLabel: {
        fontSize: 14,
        fontFamily: 'Manrope_600SemiBold',
    },
    volumeLabel: {
        fontSize: 11,
        fontFamily: 'Manrope_500Medium',
        marginTop: 2,
        opacity: 0.7,
    },
    sectionLabel: {
        fontSize: 11,
        fontFamily: 'Manrope_700Bold',
        letterSpacing: 1,
        marginTop: 8,
        marginBottom: -4,
        opacity: 0.7,
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(0,0,0,0.05)',
        marginVertical: 4,
    },
    bowelButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    bowelContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    bowelText: {
        fontSize: 16,
        fontFamily: 'Manrope_600SemiBold',
    }
});
