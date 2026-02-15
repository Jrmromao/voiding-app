import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Colors } from '@/constants/theme';
import { MaterialIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useColorScheme } from '@/hooks/use-color-scheme';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

export function ActionCard() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
        };
    });

    const handlePressIn = () => {
        scale.value = withSpring(0.98);
    };

    const handlePressOut = () => {
        scale.value = withSpring(1);
    };

    const handlePress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    };

    return (
        <View style={styles.container}>
            <Animated.View style={[styles.buttonWrapper, animatedStyle]}>
                <Pressable
                    onPress={handlePress}
                    onPressIn={handlePressIn}
                    onPressOut={handlePressOut}
                    style={[styles.button, { backgroundColor: theme.primary }]}
                >
                    <View style={styles.iconCircle}>
                        <MaterialIcons name="auto-awesome" size={32} color={theme.primary} />
                    </View>
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>Start AI Voiding</Text>
                        <Text style={styles.subtitle}>Analyze flow and record volume</Text>
                    </View>
                </Pressable>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    buttonWrapper: {
        shadowColor: '#eebd2b',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 8,
    },
    button: {
        height: 140,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
    },
    iconCircle: {
        width: 54,
        height: 54,
        borderRadius: 27,
        backgroundColor: 'rgba(255,255,255,0.25)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 4,
    },
    textContainer: {
        alignItems: 'center',
    },
    title: {
        color: '#181611',
        fontSize: 18,
        fontFamily: 'Manrope_800ExtraBold',
        letterSpacing: -0.5,
    },
    subtitle: {
        color: '#181611',
        opacity: 0.8,
        fontSize: 13,
        fontFamily: 'Manrope_500Medium',
    }
});
