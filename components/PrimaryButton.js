import { Pressable, StyleSheet, Text } from 'react-native';

export default function PrimaryButton({ title, onPress, disabled }) {
    return (
        <Pressable
            style={[styles.button, disabled && styles.disabled]}
            onPress={onPress}
            disabled={disabled}
        >
            <Text style={styles.text}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        height: 52, borderRadius: 12, backgroundColor: '#1F5C4A',
        alignItems: 'center', justifyContent: 'center',
    },
    disabled: { backgroundColor: '#A9BDB5' },
    text: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});