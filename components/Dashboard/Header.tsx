import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter, Href } from 'expo-router';
import { Colors } from '@/constants/theme';
import { MaterialIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Avatar } from '@/components/ui/Avatar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';

export function Header() {
    const router = useRouter();
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const isDark = colorScheme === 'dark';
    const [name, setName] = useState('');

    const today = new Date();
    const dateString = today.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

    const handlePress = (route: Href) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        router.push(route);
    };

    useFocusEffect(
        useCallback(() => {
            AsyncStorage.getItem('userName').then(n => {
                if (n) setName(n);
            });
        }, [])
    );

    return (
        <View style={[styles.container, { backgroundColor: isDark ? 'rgba(34, 29, 16, 0.8)' : 'rgba(255, 255, 255, 0.8)' }]}>
            <View style={styles.left}>
                <Avatar
                    size={40}
                    name={name}
                />
                <View>
                    <Text style={[styles.title, { color: theme.text }]}>Today</Text>
                    <Text style={[styles.subtitle, { color: theme.secondaryText }]}>{dateString}</Text>
                </View>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    left: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    title: {
        fontSize: 18,
        fontFamily: 'Manrope_700Bold',
        lineHeight: 22,
    },
    subtitle: {
        fontSize: 12,
        fontFamily: 'Manrope_500Medium',
    },
    right: {
        flexDirection: 'row',
        gap: 4,
    },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    pressed: {
        backgroundColor: 'rgba(0,0,0,0.05)',
    }
});
