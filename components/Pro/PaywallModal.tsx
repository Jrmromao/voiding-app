import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';

interface PaywallModalProps {
    visible: boolean;
    onClose: () => void;
    onPurchase: () => void;
    onRestore: () => void;
    price: string;
    isPurchasing: boolean;
}

export function PaywallModal({ visible, onClose, onPurchase, onRestore, price, isPurchasing }: PaywallModalProps) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={[styles.container, { backgroundColor: theme.background }]}>
                    {/* Close Button */}
                    <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                        <MaterialIcons name="close" size={24} color={theme.text} />
                    </TouchableOpacity>

                    <ScrollView contentContainerStyle={styles.content}>
                        <View style={styles.header}>
                            <View style={[styles.iconContainer, { backgroundColor: theme.primary + '20' }]}>
                                <MaterialIcons name="medical-services" size={48} color={theme.primary} />
                            </View>
                            <Text style={[styles.title, { color: theme.text }]}>Clinical Reports</Text>
                            <Text style={[styles.subtitle, { color: theme.secondaryText }]}>
                                Unlock professional PDF exports to share with your healthcare provider.
                            </Text>
                        </View>

                        <View style={styles.features}>
                            <FeatureItem icon="description" text="Unlimited PDF Generation" theme={theme} />
                            <FeatureItem icon="history" text="Complete Medical History" theme={theme} />
                            <FeatureItem icon="lock" text="100% Private & Local" theme={theme} />
                            <FeatureItem icon="verified" text="Doctor-Ready Format" theme={theme} />
                        </View>

                        <View style={[styles.priceTag, { borderColor: theme.primary }]}>
                            <Text style={[styles.priceLabel, { color: theme.secondaryText }]}>LIFETIME ACCESS</Text>
                            <Text style={[styles.priceValue, { color: theme.text }]}>{price}</Text>
                            <Text style={[styles.priceSub, { color: theme.secondaryText }]}>One-time payment. No subscription.</Text>
                        </View>
                    </ScrollView>

                    <View style={[styles.footer, { borderTopColor: theme.card }]}>
                        <TouchableOpacity
                            style={[styles.purchaseButton, { backgroundColor: theme.primary }]}
                            onPress={onPurchase}
                            disabled={isPurchasing}
                        >
                            {isPurchasing ? (
                                <ActivityIndicator color="#FFF" />
                            ) : (
                                <Text style={styles.purchaseButtonText}>Unlock Forever</Text>
                            )}
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.restoreButton} onPress={onRestore}>
                            <Text style={[styles.restoreText, { color: theme.secondaryText }]}>Restore Purchases</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

function FeatureItem({ icon, text, theme }: { icon: keyof typeof MaterialIcons.glyphMap; text: string; theme: any }) {
    return (
        <View style={styles.featureItem}>
            <MaterialIcons name={icon} size={24} color={theme.primary} style={{ marginRight: 16 }} />
            <Text style={[styles.featureText, { color: theme.text }]}>{text}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    container: {
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        height: '85%',
        paddingTop: 20,
    },
    closeButton: {
        position: 'absolute',
        top: 20,
        right: 20,
        zIndex: 10,
        padding: 8,
        backgroundColor: 'rgba(0,0,0,0.05)',
        borderRadius: 20,
    },
    content: {
        padding: 24,
        paddingTop: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    title: {
        fontSize: 26,
        fontFamily: 'Manrope_800ExtraBold',
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        fontFamily: 'Manrope_500Medium',
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: 20,
    },
    features: {
        gap: 24,
        marginBottom: 32,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    featureText: {
        fontSize: 16,
        fontFamily: 'Manrope_600SemiBold',
    },
    priceTag: {
        alignItems: 'center',
        padding: 20,
        borderWidth: 2,
        borderRadius: 16,
        borderStyle: 'dashed',
        marginBottom: 20,
        backgroundColor: 'rgba(0,0,0,0.02)',
    },
    priceLabel: {
        fontSize: 12,
        fontFamily: 'Manrope_700Bold',
        letterSpacing: 1,
        marginBottom: 4,
    },
    priceValue: {
        fontSize: 32,
        fontFamily: 'Manrope_800ExtraBold',
        marginBottom: 4,
    },
    priceSub: {
        fontSize: 12,
        fontFamily: 'Manrope_500Medium',
    },
    footer: {
        padding: 24,
        paddingBottom: 40,
        borderTopWidth: 1,
    },
    purchaseButton: {
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    purchaseButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontFamily: 'Manrope_700Bold',
    },
    restoreButton: {
        alignItems: 'center',
        padding: 8,
    },
    restoreText: {
        fontSize: 14,
        fontFamily: 'Manrope_600SemiBold',
    }
});
