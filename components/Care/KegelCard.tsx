import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import * as Haptics from 'expo-haptics';
import Animated, { useAnimatedStyle, withSpring, withRepeat, withSequence, withTiming, Easing, useSharedValue } from 'react-native-reanimated';
import { ArticleModal } from './ArticleModal';

type Level = 'Beginner' | 'Intermediate' | 'Advanced';

const LEVELS: Record<Level, { squeeze: number; rest: number }> = {
    Beginner: { squeeze: 3, rest: 3 },
    Intermediate: { squeeze: 5, rest: 5 },
    Advanced: { squeeze: 10, rest: 5 },
};

const HOW_TO_KEGEL = {
    title: 'How to do Kegels',
    subtitle: 'Strengthen your pelvic floor muscles.',
    icon: 'accessibility',
    color: '#eebd2b',
    content: [
        { type: 'paragraph', text: 'Kegel exercises strengthen the pelvic floor muscles, which support the uterus, bladder, small intestine, and rectum.' },
        { type: 'header', text: 'Step 1: Find the Muscles' },
        { type: 'paragraph', text: 'Try to stop your urine stream mid-flow. The muscles you use to do this are your pelvic floor muscles. Do not make a habit of doing this while urinating, as it can be harmful.' },
        { type: 'header', text: 'Step 2: Perfect Your Technique' },
        { type: 'bullet', text: 'Empty your bladder first.' },
        { type: 'bullet', text: 'Tighten your pelvic floor muscles, hold the squeeze for the duration shown.' },
        { type: 'bullet', text: 'Relax the muscles completely for the rest duration.' },
        { type: 'bullet', text: 'Repeat 10 times per session.' },
        { type: 'header', text: 'Tips' },
        { type: 'bullet', text: 'Don’t flex the muscles in your abdomen, thighs, or buttocks.' },
        { type: 'bullet', text: 'Breathe freely during the exercises.' }
    ]
};

export function KegelCard() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const [isActive, setIsActive] = useState(false);
    const [level, setLevel] = useState<Level>('Intermediate');
    const [timeLeft, setTimeLeft] = useState(LEVELS['Intermediate'].squeeze);
    const [phase, setPhase] = useState<'Rest' | 'Squeeze' | 'Ready'>('Ready');
    const [reps, setReps] = useState(0);
    const [showInfo, setShowInfo] = useState(false);

    // Animation value for the visualizer size
    const size = useSharedValue(1);

    useEffect(() => {
        let interval: any;
        if (isActive && reps < 10) {
            interval = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev === 1) {
                        // Switch phase
                        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                        if (phase === 'Squeeze') {
                            setPhase('Rest');
                            setReps(r => r + 1);
                            size.value = withTiming(1, { duration: 500, easing: Easing.out(Easing.quad) });
                            return LEVELS[level].rest;
                        } else {
                            setPhase('Squeeze');
                            size.value = withTiming(1.5, { duration: LEVELS[level].squeeze * 1000, easing: Easing.linear });
                            return LEVELS[level].squeeze;
                        }
                    }
                    return prev - 1;
                });
            }, 1000);
        } else if (reps >= 10) {
            setIsActive(false);
            setPhase('Ready');
            setReps(0);
            size.value = withTiming(1);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        return () => clearInterval(interval);
    }, [isActive, phase, reps, level]);

    // Handle immediate animation trigger when starting
    useEffect(() => {
        if (isActive && phase === 'Squeeze') {
            size.value = withTiming(1.5, { duration: timeLeft * 1000, easing: Easing.linear });
        }
    }, [isActive, phase]);

    const toggleTimer = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        if (!isActive) {
            setIsActive(true);
            setPhase('Squeeze');
            setTimeLeft(LEVELS[level].squeeze);
            // Animation triggered by effect
        } else {
            setIsActive(false);
            setPhase('Ready');
            setReps(0);
            size.value = withTiming(1);
        }
    };

    // Cycle levels
    const nextLevel = () => {
        if (isActive) return;
        const levels: Level[] = ['Beginner', 'Intermediate', 'Advanced'];
        const nextIndex = (levels.indexOf(level) + 1) % levels.length;
        setLevel(levels[nextIndex]);
        setTimeLeft(LEVELS[levels[nextIndex]].squeeze);
    };

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: size.value }],
        backgroundColor: phase === 'Squeeze' ? theme.tint : 'rgba(255,255,255,0.2)'
    }));

    return (
        <View style={[styles.card, { backgroundColor: theme.primary }]}>
            <View style={styles.topRow}>
                <View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <Text style={styles.title}>Daily Kegels</Text>
                        <Pressable onPress={() => setShowInfo(true)} style={styles.infoButton}>
                            <MaterialIcons name="info-outline" size={20} color="rgba(255,255,255,0.7)" />
                        </Pressable>
                    </View>
                    <Pressable onPress={nextLevel} style={styles.levelBadge}>
                        <Text style={styles.levelText}>{level}</Text>
                        <MaterialIcons name="arrow-drop-down" size={16} color="#fff" />
                    </Pressable>
                </View>
                <View style={styles.stats}>
                    <Text style={styles.repText}>{reps}/10</Text>
                </View>
            </View>

            <View style={styles.mainContent}>
                <View style={styles.timerContainer}>
                    <Text style={styles.timerText}>
                        {phase === 'Ready'
                            ? `${LEVELS[level].squeeze}s Work • ${LEVELS[level].rest}s Rest`
                            : `${phase}`}
                    </Text>
                    <Text style={styles.bigTimer}>
                        {phase === 'Ready' ? 'Start' : `${timeLeft}s`}
                    </Text>
                </View>

                <View style={styles.visualizerContainer}>
                    <Animated.View style={[styles.visualizer, animatedStyle]} />
                    <Pressable onPress={toggleTimer} style={styles.playButton}>
                        <MaterialIcons
                            name={isActive ? "stop" : "play-arrow"}
                            size={32}
                            color={theme.primary}
                        />
                    </Pressable>
                </View>
            </View>

            <ArticleModal
                visible={showInfo}
                onClose={() => setShowInfo(false)}
                article={HOW_TO_KEGEL as any}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 24,
        padding: 24,
        minHeight: 220,
        justifyContent: 'space-between',
        shadowColor: '#eebd2b',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    title: {
        fontSize: 24,
        fontFamily: 'Manrope_800ExtraBold',
        color: '#fff',
    },
    infoButton: {
        padding: 4,
    },
    levelBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        alignSelf: 'flex-start',
        marginTop: 6,
    },
    levelText: {
        color: '#fff',
        fontFamily: 'Manrope_600SemiBold',
        fontSize: 12,
        marginRight: 2,
    },
    stats: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    repText: {
        color: '#fff',
        fontFamily: 'Manrope_700Bold',
    },
    mainContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 20,
    },
    timerContainer: {
        flex: 1,
    },
    timerText: {
        color: 'rgba(255,255,255,0.8)',
        fontFamily: 'Manrope_500Medium',
        fontSize: 14,
        marginBottom: 4,
    },
    bigTimer: {
        color: '#fff',
        fontFamily: 'Manrope_800ExtraBold',
        fontSize: 36,
    },
    visualizerContainer: {
        width: 100,
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',
    },
    visualizer: {
        position: 'absolute',
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255,255,255,0.3)',
    },
    playButton: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    }
});
