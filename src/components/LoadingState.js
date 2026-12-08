import { StyleSheet, Text, View } from 'react-native';

export default function LoadingState({ rows = 3 }) {
    return (
        <View>
            <Text style={styles.eyebrow}>LOADING</Text>
            {Array.from({ length: rows }).map((_, i) => (
                <View key={i} style={styles.row}>
                    <View style={styles.tile} />
                    <View style={{ flex: 1, gap: 8 }}>
                        <View style={[styles.bar, { width: '55%' }]} />
                        <View style={[styles.bar, { width: '85%', height: 8 }]} />
                    </View>
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    eyebrow: { fontSize: 11, fontWeight: '600', letterSpacing: 1, color: '#7D5815', marginTop: 22, marginBottom: 6 },
    row: {
        flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14,
        borderBottomWidth: 1, borderBottomColor: '#DDD8CB',
    },
    tile: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#E3EAE2' },
    bar: { height: 10, borderRadius: 5, backgroundColor: '#E3EAE2' },
});