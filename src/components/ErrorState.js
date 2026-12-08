import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ErrorState({ title = 'Something went wrong', message = 'Check your internet connection and try again.', onRetry }) {
    return (
        <View style={styles.wrap}>
            <View style={styles.icon}>
                <Ionicons name="alert-circle-outline" size={26} color="#8F2417" />
            </View>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.message}>{message}</Text>
            <Pressable style={styles.button} onPress={onRetry}>
                <Ionicons name="refresh" size={18} color="#1F5C4A" />
                <Text style={styles.buttonText}>Retry</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: { alignItems: 'center', paddingTop: 56, paddingHorizontal: 24 },
    icon: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#F4D4CE', alignItems: 'center', justifyContent: 'center' },
    title: { fontSize: 22, fontWeight: '600', color: '#14231D', marginTop: 16 },
    message: { fontSize: 14, color: '#55655E', textAlign: 'center', marginTop: 8 },
    button: {
        marginTop: 20, height: 48, paddingHorizontal: 20, borderRadius: 12, borderWidth: 1, borderColor: '#C9C3B3',
        backgroundColor: '#FBF9F4', flexDirection: 'row', alignItems: 'center', gap: 8,
    },
    buttonText: { color: '#1F5C4A', fontSize: 15, fontWeight: '600' },
});