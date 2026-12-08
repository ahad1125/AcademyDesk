import { StyleSheet, Text, View } from 'react-native';

const colors = {
    Paid: { bg: '#D6EBDD', text: '#14613A' },
    Present: { bg: '#D6EBDD', text: '#14613A' },
    Partial: { bg: '#F6E3B5', text: '#6B4300' },
    Late: { bg: '#F6E3B5', text: '#6B4300' },
    Unpaid: { bg: '#F4D4CE', text: '#8F2417' },
    Absent: { bg: '#F4D4CE', text: '#8F2417' },
};

export default function StatusBadge({ status }) {
    const c = colors[status];
    return (
        <View style={[styles.badge, { backgroundColor: c.bg }]}>
            <Text style={[styles.text, { color: c.text }]}>{status}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: { paddingVertical: 3, paddingHorizontal: 8, borderRadius: 6, alignSelf: 'flex-start' },
    text: { fontSize: 12, fontWeight: '600' },
});