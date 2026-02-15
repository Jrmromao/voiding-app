import { View, Text, StyleSheet, Modal, ScrollView, Pressable, Image } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

export interface ArticleContent {
    type: 'header' | 'paragraph' | 'bullet';
    text: string;
}

export interface Article {
    title: string;
    subtitle: string;
    icon: string;
    color: string;
    content: ArticleContent[];
}

interface ArticleModalProps {
    visible: boolean;
    onClose: () => void;
    article: Article | null;
}

export function ArticleModal({ visible, onClose, article }: ArticleModalProps) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    if (!article) return null;

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.centeredView}>
                <Pressable style={styles.backdrop} onPress={onClose} />
                <View style={[styles.modalView, { backgroundColor: theme.background }]}>
                    <View style={[styles.header, { borderBottomColor: theme.border }]}>
                        <Pressable onPress={onClose} style={styles.closeButton}>
                            <MaterialIcons name="close" size={24} color={theme.text} />
                        </Pressable>
                        <Text style={[styles.headerTitle, { color: theme.text }]}>Education</Text>
                        <View style={{ width: 40 }} />
                    </View>

                    <ScrollView contentContainerStyle={styles.contentContainer}>
                        <View style={[styles.iconContainer, { backgroundColor: article.color + '20' }]}>
                            <MaterialIcons name={article.icon as any} size={48} color={article.color} />
                        </View>

                        <Text style={[styles.title, { color: theme.text }]}>{article.title}</Text>
                        <Text style={[styles.subtitle, { color: theme.secondaryText }]}>{article.subtitle}</Text>

                        <View style={styles.divider} />

                        {article.content.map((block, index) => {
                            switch (block.type) {
                                case 'header':
                                    return (
                                        <Text key={index} style={[styles.sectionHeader, { color: theme.text }]}>
                                            {block.text}
                                        </Text>
                                    );
                                case 'bullet':
                                    return (
                                        <View key={index} style={styles.bulletRow}>
                                            <View style={[styles.bullet, { backgroundColor: article.color }]} />
                                            <Text style={[styles.paragraph, { color: theme.text }]}>
                                                {block.text}
                                            </Text>
                                        </View>
                                    );
                                default:
                                    return (
                                        <Text key={index} style={[styles.paragraph, { color: theme.text }]}>
                                            {block.text}
                                        </Text>
                                    );
                            }
                        })}

                        <View style={{ height: 40 }} />
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalView: {
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        height: '92%',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: -2
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderBottomWidth: 1,
    },
    closeButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 16,
        fontFamily: 'Manrope_700Bold',
    },
    contentContainer: {
        padding: 24,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
        alignSelf: 'center',
    },
    title: {
        fontSize: 28,
        fontFamily: 'Manrope_800ExtraBold',
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        fontFamily: 'Manrope_500Medium',
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 26,
    },
    divider: {
        height: 1,
        backgroundColor: '#eee', // Consider theme.border
        marginBottom: 32,
    },
    sectionHeader: {
        fontSize: 20,
        fontFamily: 'Manrope_700Bold',
        marginTop: 24,
        marginBottom: 12,
    },
    paragraph: {
        fontSize: 16,
        fontFamily: 'Manrope_400Regular',
        lineHeight: 26,
        marginBottom: 16,
    },
    bulletRow: {
        flexDirection: 'row',
        marginBottom: 12,
        alignItems: 'flex-start',
    },
    bullet: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginTop: 10,
        marginRight: 12,
    },
});
