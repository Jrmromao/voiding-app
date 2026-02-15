import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, Dimensions, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, {
    FadeInDown,
    FadeOutLeft,
    FadeInRight,
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withTiming,
    Layout
} from 'react-native-reanimated';
import { MaterialIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useUnit } from '@/context/UnitContext';

const { width } = Dimensions.get('window');

// Premium Components
const OptionCard = ({
    icon,
    title,
    subtitle,
    selected,
    onPress
}: {
    icon: any,
    title: string,
    subtitle: string,
    selected: boolean,
    onPress: () => void
}) => {
    const scale = useSharedValue(1);
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const rStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    return (
        <Animated.View style={[rStyle, { width: '100%' }]}>
            <Pressable
                onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    onPress();
                }}
                onPressIn={() => (scale.value = withSpring(0.98))}
                onPressOut={() => (scale.value = withSpring(1))}
                style={[
                    styles.optionCard,
                    {
                        backgroundColor: theme.card,
                        borderColor: selected ? theme.primary : theme.border,
                        borderWidth: selected ? 2 : 1,
                    }
                ]}
            >
                <View style={[
                    styles.iconCircle,
                    { backgroundColor: selected ? theme.primary : 'rgba(0,0,0,0.05)' }
                ]}>
                    <MaterialIcons
                        name={icon}
                        size={24}
                        color={selected ? '#fff' : theme.icon}
                    />
                </View>
                <View style={styles.optionContent}>
                    <Text style={[styles.optionTitle, { color: theme.text }]}>{title}</Text>
                    <Text style={[styles.optionSubtitle, { color: theme.secondaryText }]}>{subtitle}</Text>
                </View>
                {selected && (
                    <View style={styles.checkCircle}>
                        <MaterialIcons name="check" size={16} color="#fff" />
                    </View>
                )}
            </Pressable>
        </Animated.View>
    );
};

export default function OnboardingScreen() {
    const [step, setStep] = useState(0);
    const [name, setName] = useState('');
    const [dailyGoal, setDailyGoal] = useState(2000); // ml
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [frequency, setFrequency] = useState(1); // Hours
    const { unitSystem, toggleUnitSystem, formatVolume } = useUnit();
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const handleNext = async () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        if (step < 5) {
            setStep(step + 1);
        } else {
            // Complete Onboarding
            await AsyncStorage.setItem('hasOnboarded', 'true');
            if (name) await AsyncStorage.setItem('userName', name);
            await AsyncStorage.setItem('hydrationGoal', dailyGoal.toString());
            await AsyncStorage.setItem('notificationsEnabled', notificationsEnabled.toString());
            await AsyncStorage.setItem('notificationFrequency', frequency.toString());
            // Set initial backup date to start the 7-day clock from today
            await AsyncStorage.setItem('lastBackupDate', new Date().toISOString());

            router.replace('/(tabs)');
        }
    };

    const handleBack = () => {
        if (step > 0) {
            setStep(step - 1);
        }
    };

    const renderContent = () => {
        switch (step) {
            case 0: // Welcome
                return (
                    <Animated.View
                        entering={FadeInRight}
                        exiting={FadeOutLeft}
                        style={styles.stepContainer}
                    >
                        <View style={styles.iconHero}>
                            <MaterialIcons name="health-and-safety" size={64} color={theme.primary} />
                        </View>
                        <Text style={[styles.title, { color: theme.text }]}>Welcome to Voiding App</Text>
                        <Text style={[styles.description, { color: theme.secondaryText }]}>
                            Your personal assistant for tracking hydration, voiding habits, and overall health.
                        </Text>
                    </Animated.View>
                );
            case 1: // Name
                return (
                    <Animated.View
                        entering={FadeInRight}
                        exiting={FadeOutLeft}
                        style={styles.stepContainer}
                    >
                        <Text style={[styles.stepLabel, { color: theme.primary }]}>STEP 1 OF 5</Text>
                        <Text style={[styles.title, { color: theme.text }]}>What should we call you?</Text>
                        <Text style={[styles.description, { color: theme.secondaryText }]}>
                            This helps us personalize your experience properly.
                        </Text>

                        <TextInput
                            style={[styles.input, {
                                color: theme.text,
                                backgroundColor: theme.card,
                                borderColor: theme.primary
                            }]}
                            placeholder="Your Name (Optional)"
                            placeholderTextColor={theme.secondaryText}
                            value={name}
                            onChangeText={setName}
                            autoFocus
                        />
                    </Animated.View>
                );
            case 2: // Units
                return (
                    <Animated.View
                        entering={FadeInRight}
                        exiting={FadeOutLeft}
                        style={styles.stepContainer}
                    >
                        <Text style={[styles.stepLabel, { color: theme.primary }]}>STEP 2 OF 5</Text>
                        <Text style={[styles.title, { color: theme.text }]}>Select your preferred units</Text>
                        <Text style={[styles.description, { color: theme.secondaryText, marginBottom: 32 }]}>
                            We'll use this for all logs and charts. You can change this later in settings.
                        </Text>

                        <View style={styles.optionsContainer}>
                            <OptionCard
                                icon="straighten"
                                title="Metric System"
                                subtitle="Milliliters (ml), Liters (L)"
                                selected={unitSystem === 'metric'}
                                onPress={() => {
                                    if (unitSystem !== 'metric') toggleUnitSystem();
                                }}
                            />
                            <OptionCard
                                icon="local-cafe"
                                title="Imperial System"
                                subtitle="Fluid Ounces (oz)"
                                selected={unitSystem === 'imperial'}
                                onPress={() => {
                                    if (unitSystem !== 'imperial') toggleUnitSystem();
                                }}
                            />
                        </View>
                    </Animated.View>
                );
            case 3: // Goal
                const displayGoal = unitSystem === 'metric' ? dailyGoal : Math.round(dailyGoal * 0.033814);
                const unitLabel = unitSystem === 'metric' ? 'ml' : 'oz';

                return (
                    <Animated.View
                        entering={FadeInRight}
                        exiting={FadeOutLeft}
                        style={styles.stepContainer}
                    >
                        <Text style={[styles.stepLabel, { color: theme.primary }]}>STEP 3 OF 5</Text>
                        <Text style={[styles.title, { color: theme.text }]}>Daily Hydration Goal</Text>
                        <Text style={[styles.description, { color: theme.secondaryText }]}>
                            Set a target to keep yourself healthy. Most people aim for {unitSystem === 'metric' ? '2000ml' : '68oz'}.
                        </Text>

                        <View style={styles.goalContainer}>
                            <Pressable
                                onPress={() => {
                                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                                    setDailyGoal(prev => Math.max(500, prev - 250));
                                }}
                                style={[styles.circleButton, { backgroundColor: theme.card, borderColor: theme.border }]}
                            >
                                <MaterialIcons name="remove" size={32} color={theme.text} />
                            </Pressable>

                            <View style={styles.goalDisplay}>
                                <Text style={[styles.goalValue, { color: theme.text }]}>
                                    {displayGoal}
                                </Text>
                                <Text style={[styles.goalUnit, { color: theme.secondaryText }]}>
                                    {unitLabel}
                                </Text>
                            </View>

                            <Pressable
                                onPress={() => {
                                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                                    setDailyGoal(prev => Math.min(5000, prev + 250));
                                }}
                                style={[styles.circleButton, { backgroundColor: theme.card, borderColor: theme.border }]}
                            >
                                <MaterialIcons name="add" size={32} color={theme.text} />
                            </Pressable>
                        </View>
                    </Animated.View>
                );
            case 4: // Notifications
                return (
                    <Animated.View
                        entering={FadeInRight}
                        exiting={FadeOutLeft}
                        style={styles.stepContainer}
                    >
                        <Text style={[styles.stepLabel, { color: theme.primary }]}>STEP 4 OF 5</Text>
                        <Text style={[styles.title, { color: theme.text }]}>Stay on Track</Text>
                        <Text style={[styles.description, { color: theme.secondaryText, marginBottom: 32 }]}>
                            We can send you gentle reminders to drink water and log your habits.
                        </Text>

                        <View style={styles.optionsContainer}>
                            <OptionCard
                                icon={notificationsEnabled ? "notifications-active" : "notifications-off"}
                                title="Enable Reminders"
                                subtitle={notificationsEnabled ? "We'll remind you to hydrate" : "No notifications will be sent"}
                                selected={notificationsEnabled}
                                onPress={() => setNotificationsEnabled(!notificationsEnabled)}
                            />

                            {notificationsEnabled && (
                                <View style={styles.frequencyContainer}>
                                    <Text style={[styles.frequencyLabel, { color: theme.text }]}>How often?</Text>
                                    <View style={styles.frequencyOptions}>
                                        {[1, 2, 3].map((hr) => (
                                            <Pressable
                                                key={hr}
                                                onPress={() => {
                                                    Haptics.selectionAsync();
                                                    setFrequency(hr);
                                                }}
                                                style={[
                                                    styles.freqButton,
                                                    {
                                                        backgroundColor: frequency === hr ? theme.primary : theme.card,
                                                        borderColor: frequency === hr ? theme.primary : theme.border
                                                    }
                                                ]}
                                            >
                                                <Text style={[
                                                    styles.freqText,
                                                    { color: frequency === hr ? '#fff' : theme.text }
                                                ]}>{hr}h</Text>
                                            </Pressable>
                                        ))}
                                    </View>
                                </View>
                            )}
                        </View>
                    </Animated.View>
                );
            case 5: // Backup
                return (
                    <Animated.View
                        entering={FadeInRight}
                        exiting={FadeOutLeft}
                        style={styles.stepContainer}
                    >
                        <Text style={[styles.stepLabel, { color: theme.primary }]}>STEP 5 OF 5</Text>
                        <Text style={[styles.title, { color: theme.text }]}>Data Security</Text>
                        <Text style={[styles.description, { color: theme.secondaryText, marginBottom: 32 }]}>
                            Your data never leaves this device. To keep it safe, we'll remind you to export a backup every 7 days.
                        </Text>

                        <View style={styles.optionsContainer}>
                            <OptionCard
                                icon="security"
                                title="Privacy First"
                                subtitle="100% Local Storage. No Cloud accounts required."
                                selected={true}
                                onPress={() => { }}
                            />
                            <OptionCard
                                icon="sync"
                                title="Manual Backups"
                                subtitle="Export clinical logs anytime to your preferred cloud provider."
                                selected={true}
                                onPress={() => { }}
                            />
                        </View>
                    </Animated.View>
                );
        }
    };
    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <View style={styles.progressBar}>
                    <Animated.View
                        style={[
                            styles.progressFill,
                            {
                                backgroundColor: theme.primary,
                                width: `${((step + 1) / 6) * 100}%`
                            }
                        ]}
                        layout={Layout.springify()}
                    />
                </View>

                <View style={styles.content}>
                    {renderContent()}
                </View>

                <View style={styles.footer}>
                    {step > 0 && (
                        <Pressable onPress={handleBack} style={styles.backButton}>
                            <Text style={[styles.backText, { color: theme.secondaryText }]}>Back</Text>
                        </Pressable>
                    )}

                    <Pressable
                        onPress={handleNext}
                        style={({ pressed }) => [
                            styles.nextButton,
                            { backgroundColor: theme.primary, opacity: pressed ? 0.9 : 1 }
                        ]}
                    >
                        <Text style={styles.nextText}>
                            {step === 5 ? "Get Started" : "Continue"}
                        </Text>
                        <MaterialIcons name="arrow-forward" size={20} color="#fff" />
                    </Pressable>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    progressBar: {
        height: 4,
        backgroundColor: 'rgba(0,0,0,0.05)',
        marginHorizontal: 20,
        borderRadius: 2,
        marginBottom: 20,
    },
    progressFill: {
        height: '100%',
        borderRadius: 2,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
    },
    stepContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    stepLabel: {
        fontSize: 12,
        fontFamily: 'Manrope_800ExtraBold',
        letterSpacing: 1,
        marginBottom: 12,
    },
    title: {
        fontSize: 32,
        fontFamily: 'Manrope_800ExtraBold',
        marginBottom: 12,
        lineHeight: 40,
    },
    description: {
        fontSize: 16,
        fontFamily: 'Manrope_500Medium',
        lineHeight: 24,
    },
    iconHero: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(238, 189, 43, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 32,
    },
    input: {
        fontSize: 20,
        fontFamily: 'Manrope_600SemiBold',
        padding: 20,
        borderRadius: 16,
        borderWidth: 2,
        marginTop: 32,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 24,
    },
    backButton: {
        paddingVertical: 16,
        paddingHorizontal: 8,
    },
    backText: {
        fontSize: 16,
        fontFamily: 'Manrope_600SemiBold',
    },
    nextButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
        marginLeft: 'auto', // Pushes to right if no back button
    },
    nextText: {
        color: '#fff',
        fontSize: 16,
        fontFamily: 'Manrope_700Bold',
    },
    optionsContainer: {
        gap: 16,
    },
    optionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        borderRadius: 20,
        gap: 16,
    },
    iconCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    optionContent: {
        flex: 1,
    },
    optionTitle: {
        fontSize: 18,
        fontFamily: 'Manrope_700Bold',
        marginBottom: 4,
    },
    optionSubtitle: {
        fontSize: 14,
        fontFamily: 'Manrope_500Medium',
    },
    checkCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#078812',
        justifyContent: 'center',
        alignItems: 'center',
    },
    goalContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 32,
    },
    circleButton: {
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
    },
    goalDisplay: {
        alignItems: 'center',
    },
    goalValue: {
        fontSize: 48,
        fontFamily: 'Manrope_800ExtraBold',
        lineHeight: 56,
    },
    goalUnit: {
        fontSize: 16,
        fontFamily: 'Manrope_600SemiBold',
        marginTop: 4,
    },
    frequencyContainer: {
        marginTop: 24,
        paddingTop: 24,
        borderTopWidth: 1,
        borderTopColor: 'rgba(0,0,0,0.05)',
    },
    frequencyLabel: {
        fontSize: 14,
        fontFamily: 'Manrope_600SemiBold',
        marginBottom: 12,
    },
    frequencyOptions: {
        flexDirection: 'row',
        gap: 12,
    },
    freqButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 12,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    freqText: {
        fontSize: 16,
        fontFamily: 'Manrope_700Bold',
    }
});
