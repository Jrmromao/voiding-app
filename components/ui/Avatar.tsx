import { View, Text, StyleSheet, Image } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { LinearGradient } from 'expo-linear-gradient';

type Props = {
    size?: number;
    imageUrl?: string;
    initials?: string;
    name?: string;
};

export function Avatar({ size = 40, imageUrl, initials, name }: Props) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    // Derive initials if not provided
    const displayInitials = initials || (name
        ? name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
        : 'ME');

    return (
        <View style={[
            styles.container,
            {
                width: size,
                height: size,
                borderRadius: size / 2,
                borderColor: 'rgba(238, 189, 43, 0.4)',
            }
        ]}>
            <View style={[
                styles.innerRing,
                {
                    width: size - 6,
                    height: size - 6,
                    borderRadius: (size - 6) / 2,
                    backgroundColor: theme.background,
                }
            ]}>
                {imageUrl ? (
                    <Image
                        source={{ uri: imageUrl }}
                        style={{ width: '100%', height: '100%', borderRadius: 999 }}
                    />
                ) : (
                    <LinearGradient
                        colors={[theme.primary, '#E6B620']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.gradient}
                    >
                        <Text style={[
                            styles.text,
                            {
                                fontSize: size * 0.35,
                                color: '#fff',
                                lineHeight: size * 0.45 // Center vertically better
                            }
                        ]}>
                            {displayInitials}
                        </Text>
                    </LinearGradient>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        shadowColor: "#E6B620",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2, // Subtle glow
        shadowRadius: 8,
        elevation: 4,
    },
    innerRing: {
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        borderWidth: 1.5,
        borderColor: '#fff', // White ring between border and image
    },
    gradient: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontFamily: 'Manrope_800ExtraBold',
        textAlign: 'center',
    }
});
