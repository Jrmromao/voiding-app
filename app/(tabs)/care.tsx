import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { KegelCard } from '@/components/Care/KegelCard';
import { CareEducation } from '@/components/Care/CareEducation';

export default function CareScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={[styles.pageTitle, { color: theme.text }]}>Care & Health</Text>
                    <Text style={[styles.pageSubtitle, { color: theme.secondaryText }]}>Daily Habits</Text>
                </View>

                <View style={styles.section}>
                    <KegelCard />
                </View>

                <View style={styles.section}>
                    <CareEducation />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    header: {
        marginBottom: 24,
    },
    pageTitle: {
        fontSize: 32,
        fontFamily: 'Manrope_800ExtraBold',
    },
    pageSubtitle: {
        fontSize: 16,
        fontFamily: 'Manrope_500Medium',
        marginTop: 4,
    },
    section: {
        marginBottom: 32,
    }
});
