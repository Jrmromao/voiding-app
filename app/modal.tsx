import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { useUnit } from '@/context/UnitContext';

export default function AdjustGoalModal() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const { unitSystem } = useUnit();
  const [goal, setGoal] = useState(2000);

  useEffect(() => {
    AsyncStorage.getItem('hydrationGoal').then(g => {
      if (g) setGoal(parseInt(g, 10));
    });
  }, []);

  const handleSave = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await AsyncStorage.setItem('hydrationGoal', goal.toString());
    router.back();
  };

  const displayGoal = unitSystem === 'metric' ? goal : Math.round(goal * 0.033814);
  const unitLabel = unitSystem === 'metric' ? 'ml' : 'oz';

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Custom Header */}
      <View style={styles.customHeader}>
        <Pressable onPress={() => router.back()} style={styles.closeButton}>
          <MaterialIcons name="close" size={24} color={theme.text} />
        </Pressable>
        <Text style={[styles.title, { color: theme.text, marginBottom: 0 }]}>Adjust Daily Goal</Text>
        <View style={{ width: 24 }} />
      </View>

      <Text style={[styles.subtitle, { color: theme.secondaryText }]}>
        Set a realistic hydration target.
      </Text>

      <View style={styles.content}>
        <View style={styles.goalContainer}>
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setGoal(prev => Math.max(500, prev - 250));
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
              setGoal(prev => Math.min(5000, prev + 250));
            }}
            style={[styles.circleButton, { backgroundColor: theme.card, borderColor: theme.border }]}
          >
            <MaterialIcons name="add" size={32} color={theme.text} />
          </Pressable>
        </View>

        <View style={[styles.infoCard, { backgroundColor: theme.card }]}>
          <MaterialIcons name="info-outline" size={24} color={theme.primary} />
          <Text style={[styles.infoText, { color: theme.secondaryText }]}>
            Most health organizations recommend around {unitSystem === 'metric' ? '2000ml' : '68oz'} per day for an average adult.
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Pressable onPress={() => router.back()} style={styles.cancelButton}>
          <Text style={[styles.cancelText, { color: theme.secondaryText }]}>Cancel</Text>
        </Pressable>
        <Pressable
          onPress={handleSave}
          style={[styles.saveButton, { backgroundColor: theme.primary }]}
        >
          <Text style={styles.saveText}>Save New Goal</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 12, // Reduced due to header
  },
  customHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 12,
  },
  header: {
    alignItems: 'center',
    marginTop: 0,
    marginBottom: 40,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Manrope_800ExtraBold',
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Manrope_500Medium',
    textAlign: 'center',
    marginBottom: 32,
  },
  closeButton: {
    padding: 4,
  },
  content: {
    flex: 1,
    alignItems: 'center',
  },
  goalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
    marginBottom: 40,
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
  infoCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    gap: 12,
    maxWidth: '100%',
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Manrope_500Medium',
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
  },
  cancelButton: {
    padding: 16,
  },
  cancelText: {
    fontSize: 16,
    fontFamily: 'Manrope_600SemiBold',
  },
  saveButton: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
  },
  saveText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
  }
});
