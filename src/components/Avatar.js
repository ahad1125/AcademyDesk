import { StyleSheet, Text, View } from 'react-native';

export default function Avatar({ name, size = 40 }) {
    const initials = name.split(' ').map((w) => w[0]).join('');
    return (
        <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }]}>
            <Text style={[styles.text, { fontSize: size < 40 ? 12 : 13 }]}>{initials}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    circle: { backgroundColor: '#E3EAE2', alignItems: 'center', justifyContent: 'center' },
    text: { fontWeight: '600', color: '#1F5C4A' },
});