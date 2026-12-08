import { Ionicons } from '@expo/vector-icons';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Toast({ message, onHide, bottom = 100 }) {
    useEffect(() => {
        if (!message) return;
        const t = setTimeout(onHide, 2500);
        return () => clearTimeout(t);
    }, [message]);

    if (!message) return null;
    return (
        <View style={[styles.wrap, { bottom }]} pointerEvents="none">
            <View style={styles.toast}>
                <Ionicons name="checkmark-circle" size={18} color="#A9D5B7" />
                <Text style={styles.text}>{message}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: { position: 'absolute', left: 20, right: 20, alignItems: 'center' },
    toast: {
        flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#12352B',
        paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12,
    },
    text: { color: '#F6F2E7', fontSize: 14, fontWeight: '500' },
});