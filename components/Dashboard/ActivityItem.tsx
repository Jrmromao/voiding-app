import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { ActivityItemProps } from '@/context/ActivityContext';

interface ActivityItemComponentProps {
    item: ActivityItemProps;
    theme: typeof Colors.light;
    isDark: boolean;
}

export function ActivityItem({ item, theme, isDark }: ActivityItemComponentProps) {
    let iconName: keyof typeof MaterialIcons.glyphMap = 'local-drink';
    let iconBg = theme.primary;
    let iconColor = theme.primary;

    if (item.type === 'water') {
        iconName = 'local-drink';
        iconBg = 'rgba(238, 189, 43, 0.1)';
        iconColor = theme.primary;
    } else if (item.type === 'voiding') {
        iconName = 'opacity';
        iconBg = 'rgba(238, 189, 43, 0.1)';
        iconColor = theme.primary;
    } else if (item.type === 'bowel') {
        iconName = 'layers';
        iconBg = 'rgba(238, 189, 43, 0.1)';
        iconColor = theme.primary;
    } else if (item.type === 'coffee') {
        iconName = 'coffee';
        iconBg = 'rgba(238, 189, 43, 0.1)';
        iconColor = theme.primary;
    }

    const tagColorStyle = item.tagColor === 'green' ? '#16a34a' : (item.tagColor === 'primary' ? theme.primary : theme.secondaryText);

    return (
        <View style={[styles.item, { backgroundColor: theme.card }]}>
            <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
                <MaterialIcons name={iconName} size={22} color={iconColor} />
            </View>
            <View style={styles.details}>
                <Text style={[styles.itemTitle, { color: theme.text }]}>{item.title || 'Log Entry'}</Text>
                <Text style={[styles.itemTime, { color: theme.secondaryText }]}>{item.time || 'Just now'}</Text>
            </View>
            <View style={styles.right}>
                <Text style={[styles.amount, { color: theme.text }]}>{item.amount}</Text>
                {item.tag && (
                    <View style={[styles.tagContainer, { backgroundColor: item.tagColor === 'green' ? 'rgba(22, 163, 74, 0.1)' : 'rgba(238, 189, 43, 0.1)' }]}>
                        <Text style={[styles.tag, { color: tagColorStyle }]}>{item.tag}</Text>
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 1,
        marginBottom: 8,
    },
    iconBox: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    details: {
        flex: 1,
        marginLeft: 14,
    },
    itemTitle: {
        fontSize: 15,
        fontFamily: 'Manrope_700Bold',
        marginBottom: 2,
    },
    itemTime: {
        fontSize: 12,
        fontFamily: 'Manrope_500Medium',
    },
    right: {
        alignItems: 'flex-end',
    },
    amount: {
        fontSize: 16,
        fontFamily: 'Manrope_700Bold',
        marginBottom: 4,
    },
    tagContainer: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
    },
    tag: {
        fontSize: 10,
        fontFamily: 'Manrope_800ExtraBold',
        letterSpacing: 0.5,
    }
});
