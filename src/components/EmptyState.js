import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function EmptyState({ title, message, actionLabel, onAction }) {
    return (
        <View style={styles.wrap}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.message}>{message}</Text>
            {actionLabel && (
                <Pressable style={styles.button} onPress={onAction}>
                    <Ionicons name="add" size={20} color="#FFFFFF" />
                    <Text style={styles.buttonText}>{actionLabel}</Text>
                </Pressable>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: { alignItems: 'center', paddingTop: 56, paddingHorizontal: 24 },
    title: { fontSize: 22, fontWeight: '600', color: '#14231D' },
    message: { fontSize: 14, color: '#55655E', textAlign: 'center', marginTop: 8, lineHeight: 20 },
    button: {
        marginTop: 20, height: 48, paddingHorizontal: 20, borderRadius: 12, backgroundColor: '#1F5C4A',
        flexDirection: 'row', alignItems: 'center', gap: 8,
    },
    buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});