import { View, Text, StyleSheet, Pressable, Switch } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';

type Props = {
    icon: string;
    label: string;
    color?: string;
    isDestructive?: boolean;
    onPress?: () => void;
    value?: string;
    hasSwitch?: boolean;
    switchValue?: boolean;
    onSwitchChange?: (val: boolean) => void;
};

export function SettingItem({
    icon,
    label,
    color,
    isDestructive,
    onPress,
    value,
    hasSwitch,
    switchValue,
    onSwitchChange
}: Props) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const itemColor = isDestructive ? '#FF3B30' : (color || theme.text);

    return (
        <Pressable
            onPress={hasSwitch ? undefined : onPress}
            style={({ pressed }) => [
                styles.container,
                { backgroundColor: theme.card },
                pressed && !hasSwitch && { backgroundColor: theme.border }
            ]}
        >
            <View style={[styles.iconBox, { backgroundColor: isDestructive ? '#FF3B3020' : theme.background }]}>
                <MaterialIcons name={icon as any} size={20} color={itemColor} />
            </View>

            <View style={styles.content}>
                <Text style={[styles.label, { color: itemColor }]}>{label}</Text>
            </View>

            {hasSwitch ? (
                <Switch
                    value={switchValue}
                    onValueChange={onSwitchChange}
                    trackColor={{ true: theme.primary }}
                />
            ) : (
                <View style={styles.right}>
                    {value && <Text style={[styles.value, { color: theme.secondaryText }]}>{value}</Text>}
                    <MaterialIcons name="chevron-right" size={20} color={theme.secondaryText} />
                </View>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 16,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: 'rgba(0,0,0,0.1)',
    },
    iconBox: {
        width: 32,
        height: 32,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
    },
    label: {
        fontSize: 16,
        fontFamily: 'Manrope_600SemiBold',
    },
    right: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    value: {
        fontSize: 14,
        fontFamily: 'Manrope_500Medium',
    }
});
