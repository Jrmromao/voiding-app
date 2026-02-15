
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, Dimensions, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { usePro } from '@/context/ProContext'; // Import the hook
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

// Feature data for the list
const FEATURES = [
  {
    icon: 'time-outline',
    title: 'Unlimited History',
    desc: 'Access your entire voiding log history beyond the last 3 days.'
  },
  {
    icon: 'document-text-outline',
    title: 'Clinical PDF Reports',
    desc: 'Generate professional reports for your doctor visits.'
  },
  {
    icon: 'analytics-outline',
    title: 'Advanced Trends',
    desc: 'Analyze weekly and monthly patterns to spot improvements.'
  },
  {
    icon: 'heart-outline',
    title: 'Support Development',
    desc: 'Support an independent developer building health tools.'
  }
];

export default function PaywallScreen() {
  const router = useRouter();
  const { purchasePro, restorePurchases, currentPackage, isPro } = usePro();

  // If user becomes pro while on this screen, close it
  React.useEffect(() => {
    if (isPro) {
      router.back();
    }
  }, [isPro]);

  const handlePurchase = async () => {
    try {
      await purchasePro();
    } catch (e) {
      console.error(e);
      // Alert is handled in context
    }
  };

  const handleRestore = async () => {
    try {
      await restorePurchases();
    } catch (e) {
      console.error(e);
      // Alert is handled in context
    }
  };
  
  const openLink = (url: string) => {
      Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Background decoration */}
      <View style={styles.backgroundCircle} />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header / Nav */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Hero Section */}
        <View style={styles.hero}>
          <View style={styles.iconContainer}>
            <Ionicons name="star" size={40} color="#FFD700" />
          </View>
          <Text style={styles.title}>Unlock Complete Health Insights</Text>
          <Text style={styles.subtitle}>
             Get the full picture of your bladder health with premium analytics and reporting.
          </Text>
        </View>

        {/* Feature List */}
        <View style={styles.featuresContainer}>
          {FEATURES.map((feature, index) => (
            <View key={index} style={styles.featureRow}>
              <View style={styles.featureIcon}>
                <Ionicons name={feature.icon as any} size={24} color="#eebd2b" />
              </View>
              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDesc}>{feature.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Subscription Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Yearly Access</Text>
          <Text style={styles.cardPrice}>
            {currentPackage?.product.priceString || "$29.99"} <Text style={styles.perYear}>/ year</Text>
          </Text>
          <Text style={styles.cardNote}>
              Just {currentPackage ? (currentPackage.product.price / 12).toFixed(2) : "$2.50"} / month
          </Text>
          
          <TouchableOpacity style={styles.subscribeButton} onPress={handlePurchase}>
            <Text style={styles.subscribeButtonText}>Start 7-Day Free Trial</Text>
          </TouchableOpacity>
          
          <Text style={styles.trialNote}>Cancel anytime in settings.</Text>
        </View>

        <TouchableOpacity style={styles.restoreButton} onPress={handleRestore}>
           <Text style={styles.restoreText}>Restore Purchases</Text>
        </TouchableOpacity>

        {/* Legal Footer */}
        <View style={styles.footer}>
            <TouchableOpacity onPress={() => openLink('https://www.apple.com/legal/internet-services/itunes/dev/stdeula/')}>
                <Text style={styles.footerLink}>Terms of Use</Text>
            </TouchableOpacity>
            <Text style={styles.footerDivider}>•</Text>
            <TouchableOpacity onPress={() => openLink('https://costlens.dev/privacy')}>
                <Text style={styles.footerLink}>Privacy Policy</Text>
            </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111318', // Consistent dark background
  },
  scrollContent: {
    paddingBottom: 40,
  },
  backgroundCircle: {
      position: 'absolute',
      width: width * 1.2,
      height: width * 1.2,
      borderRadius: width * 0.6,
      backgroundColor: '#eebd2b',
      top: -width * 0.8,
      left: -width * 0.1,
      opacity: 0.1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  hero: {
    paddingHorizontal: 24,
    marginTop: 20,
    alignItems: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(238, 189, 43, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(238, 189, 43, 0.3)',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 36,
    fontFamily: Platform.select({ ios: 'Manrope-ExtraBold', android: 'Manrope_800ExtraBold' }),
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
    fontFamily: Platform.select({ ios: 'Manrope-Regular', android: 'Manrope_400Regular' }),
  },
  featuresContainer: {
    paddingHorizontal: 24,
    marginBottom: 40,
  },
  featureRow: {
    flexDirection: 'row',
    marginBottom: 24,
    alignItems: 'flex-start',
  },
  featureIcon: {
    marginRight: 16,
    marginTop: 2,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
    fontFamily: Platform.select({ ios: 'Manrope-Bold', android: 'Manrope_700Bold' }),
  },
  featureDesc: {
    fontSize: 14,
    color: '#9CA3AF',
    lineHeight: 20,
    fontFamily: Platform.select({ ios: 'Manrope-Regular', android: 'Manrope_400Regular' }),
  },
  card: {
    backgroundColor: '#1C1F26',
    marginHorizontal: 20,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 14,
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
    fontWeight: '600',
  },
  cardPrice: {
    fontSize: 32,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 4,
    fontFamily: Platform.select({ ios: 'Manrope-ExtraBold', android: 'Manrope_800ExtraBold' }),
  },
  perYear: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '400',
  },
  cardNote: {
    fontSize: 14,
    color: '#eebd2b',
    marginBottom: 24,
    fontWeight: '600',
  },
  subscribeButton: {
    width: '100%',
    backgroundColor: '#eebd2b',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  subscribeButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#000',
    fontFamily: Platform.select({ ios: 'Manrope-Bold', android: 'Manrope_700Bold' }),
  },
  trialNote: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
  },
  restoreButton: {
    padding: 16,
    alignItems: 'center',
  },
  restoreText: {
    fontSize: 15,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  footer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginBottom: 20,
      marginTop: 10,
  },
  footerLink: {
      fontSize: 12,
      color: '#6B7280',
      textDecorationLine: 'underline',
  },
  footerDivider: {
      fontSize: 12,
      color: '#6B7280',
      marginHorizontal: 10,
  }
});
