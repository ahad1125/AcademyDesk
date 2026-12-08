import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

export default function LogoutButton() {
    const router = useRouter();
    return (
        <Pressable style={styles.button} onPress={() => router.replace('/')} accessibilityLabel="Log out">
            <Ionicons name="log-out-outline" size={18} color="#1F5C4A" />
            <Text style={styles.text}>Log out</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: { flexDirection: 'row', alignItems: 'center', gap: 4, height: 44 },
    text: { fontSize: 13, fontWeight: '600', color: '#1F5C4A' },
});