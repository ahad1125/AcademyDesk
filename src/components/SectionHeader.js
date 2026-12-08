import { StyleSheet, Text, View } from 'react-native';

export default function SectionHeader({ title, right }) {
    return (
        <View style={styles.wrap}>
            <Text style={styles.title}>{title}</Text>
            {right}
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        paddingTop: 22, paddingBottom: 6, borderBottomWidth: 1, borderBottomColor: '#DDD8CB',
    },
    title: { fontSize: 11, fontWeight: '600', letterSpacing: 1, color: '#7D5815' },
});