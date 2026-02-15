import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { ArticleModal } from './ArticleModal';

const ARTICLES = [
    {
        id: 'irritants',
        icon: 'restaurant-menu',
        title: 'Bladder Irritants',
        subtitle: 'Foods and drinks that may worsen symptoms.',
        color: '#FF6B6B',
        content: [
            { type: 'paragraph', text: 'Certain foods and beverages can irritate the bladder lining, causing urgency, frequency, or even pain. Identifying these triggers is a key step in managing bladder health.' },
            { type: 'header', text: 'Common Offenders' },
            { type: 'bullet', text: 'Caffeine (Coffee, Tea, Soda): Takes water out of your body and increases urgency.' },
            { type: 'bullet', text: 'Alcohol: A strong diuretic that increases urine production.' },
            { type: 'bullet', text: 'Acidic Foods: Tomatoes, citrus fruits (lemons, oranges, grapefruits), and spicy foods.' },
            { type: 'bullet', text: 'Artificial Sweeteners: Can be more irritating than natural sugar.' },
            { type: 'header', text: 'What to Try Instead' },
            { type: 'paragraph', text: 'Try switching to low-acid alternatives like pear or apple juice, herbal teas (peppermint or chamomile), and water. Expanding your diet with bladder-friendly foods like bananas, oats, and lean proteins can also help.' }
        ]
    },
    {
        id: 'urgency',
        icon: 'spa',
        title: 'Calming Urgency',
        subtitle: 'Techniques to regain control when you gotta go.',
        color: '#4ECDC4',
        content: [
            { type: 'paragraph', text: 'Urge suppression is a technique to help control sudden, strong urges to urinate. Instead of rushing to the bathroom (which increases pressure), try these steps to calm the bladder.' },
            { type: 'header', text: 'The "Freeze and Squeeze" Method' },
            { type: 'bullet', text: 'Stop moving. Sit down if possible. Movement can increase bladder pressure.' },
            { type: 'bullet', text: 'Squeeze your pelvic floor muscles (Kegels) quickly 5-10 times. This sends a signal to the bladder muscle to relax.' },
            { type: 'bullet', text: 'Relax your body. Take deep breaths. Tension makes urgency worse.' },
            { type: 'bullet', text: 'Wait for the urge to subside. Once it passes, walk slowly to the bathroom.' },
            { type: 'header', text: 'Distraction' },
            { type: 'paragraph', text: 'Mental distraction can also be powerful. Count backward from 100 by 7s, or think of a complex task to take your mind off the urge.' }
        ]
    },
    {
        id: 'hydration',
        icon: 'water-drop',
        title: 'Hydration Matters',
        subtitle: 'Why drinking less water is actually bad for you.',
        color: '#45B7D1',
        content: [
            { type: 'paragraph', text: 'It seems logical to drink less if you want to urinate less, but this often backfires. Concentrated urine is highly irritating to the bladder lining, which can actually cause MORE urgency and frequency.' },
            { type: 'header', text: 'Finding the Balance' },
            { type: 'paragraph', text: 'Aim for pale yellow urine. If it is dark, you need more water. If it is completely clear, you might be over-hydrating.' },
            { type: 'header', text: 'Tips' },
            { type: 'bullet', text: 'Sip water throughout the day rather than gulping large amounts at once.' },
            { type: 'bullet', text: 'Limit fluids 2 hours before bed if you wake up often at night (Nocturia).' },
            { type: 'bullet', text: 'Water is the best fluid for your bladder.' }
        ]
    },
    {
        id: 'timed_voiding',
        icon: 'schedule',
        title: 'Timed Voiding',
        subtitle: 'Retraining your bladder with a schedule.',
        color: '#A06CD5',
        content: [
            { type: 'paragraph', text: 'Timed voiding is a technique where you urinate on a schedule rather than waiting for the urge. This helps keep the bladder from getting too full and can prevent accidents.' },
            { type: 'header', text: 'How to Start' },
            { type: 'bullet', text: 'Set a schedule: Go to the bathroom every 2-3 hours during the day, whether you feel the urge or not.' },
            { type: 'bullet', text: 'Stick to it: Use an alarm or phone reminder.' },
            { type: 'bullet', text: 'Adjust: If you are dry between visits, you can slowly increase the time interval by 15 minutes.' },
            { type: 'paragraph', text: 'This technique is especially helpful for retraining the bladder to hold more urine comfortably over time.' }
        ]
    }
];

export function CareEducation() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const [selectedArticle, setSelectedArticle] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);

    const openArticle = (article: any) => {
        setSelectedArticle(article);
        setModalVisible(true);
    };

    return (
        <View style={styles.container}>
            <Text style={[styles.header, { color: theme.text }]}>Education</Text>
            {ARTICLES.map((item, index) => (
                <Pressable
                    key={index}
                    onPress={() => openArticle(item)}
                    style={({ pressed }) => [
                        styles.card,
                        { backgroundColor: theme.card, borderColor: theme.border },
                        pressed && { opacity: 0.7 }
                    ]}
                >
                    <View style={[styles.iconBox, { backgroundColor: item.color + '20' }]}>
                        <MaterialIcons name={item.icon as any} size={24} color={item.color} />
                    </View>
                    <View style={styles.content}>
                        <Text style={[styles.title, { color: theme.text }]}>{item.title}</Text>
                        <Text style={[styles.subtitle, { color: theme.secondaryText }]}>{item.subtitle}</Text>
                    </View>
                    <MaterialIcons name="chevron-right" size={24} color={theme.secondaryText} />
                </Pressable>
            ))}

            <ArticleModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                article={selectedArticle}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 16,
    },
    header: {
        fontSize: 18,
        fontFamily: 'Manrope_700Bold',
        marginBottom: 4,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        gap: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    iconBox: {
        width: 48,
        height: 48,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontFamily: 'Manrope_700Bold',
        marginBottom: 2,
    },
    subtitle: {
        fontSize: 13,
        fontFamily: 'Manrope_500Medium',
        lineHeight: 18,
    }
});
