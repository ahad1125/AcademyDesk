import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LogoutButton from '../components/LogoutButton';
import SectionHeader from '../components/SectionHeader';
import StatusBadge from '../components/StatusBadge';

const fee = { due: 3500, paid: 2000 };
const attendance = { present: 18, late: 2, absent: 1 };

const recent = [
    { id: '1', date: 'Wed, 2 Dec', status: 'Present' },
    { id: '2', date: 'Mon, 30 Nov', status: 'Late' },
    { id: '3', date: 'Fri, 27 Nov', status: 'Absent' },
];
const payments = [
    { id: '1', date: '2 Dec', method: 'Easypaisa', amount: 2000 },
    { id: '2', date: '1 Nov', method: 'Cash', amount: 3500 },
];

const money = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

export default function ParentHome() {
    const balance = fee.due - fee.paid;
    const pct = Math.round((fee.paid / fee.due) * 100);
    const totalClasses = attendance.present + attendance.late + attendance.absent;

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.eyebrow}>AL-NOOR ACADEMY · CLASS 9 MATHS</Text>
                        <Text style={styles.title}>Ayesha Khan</Text>
                        <Text style={styles.muted}>Sir Hamza Raza</Text>
                    </View>
                    <LogoutButton />
                </View>

                <View style={styles.panel}>
                    <Text style={styles.panelEyebrow}>DECEMBER FEE</Text>
                    <View style={styles.panelRow}>
                        <View>
                            <Text style={styles.panelLabel}>Balance</Text>
                            <Text style={styles.panelAmount}>Rs {money(balance)}</Text>
                        </View>
                        <StatusBadge status="Partial" />
                    </View>
                    <View style={styles.bar}>
                        <View style={[styles.barFill, { width: `${pct}%` }]} />
                    </View>
                    <Text style={styles.panelNote}>Rs {money(fee.paid)} paid of Rs {money(fee.due)}</Text>
                </View>

                <SectionHeader title={`ATTENDANCE · ${totalClasses} CLASSES`} />
                <View style={styles.stack}>
                    <View style={[styles.stackSeg, { flex: attendance.present, backgroundColor: '#2E8B5B' }]} />
                    <View style={[styles.stackSeg, { flex: attendance.late, backgroundColor: '#D9A23A' }]} />
                    <View style={[styles.stackSeg, { flex: attendance.absent, backgroundColor: '#B5473A' }]} />
                </View>
                <View style={styles.legend}>
                    <Text style={styles.muted}><Text style={[styles.count, { color: '#14613A' }]}>{attendance.present}</Text> present</Text>
                    <Text style={styles.muted}><Text style={[styles.count, { color: '#6B4300' }]}>{attendance.late}</Text> late</Text>
                    <Text style={styles.muted}><Text style={[styles.count, { color: '#8F2417' }]}>{attendance.absent}</Text> absent</Text>
                </View>
                {recent.map((r) => (
                    <View key={r.id} style={styles.row}>
                        <Text style={styles.date}>{r.date}</Text>
                        <StatusBadge status={r.status} />
                    </View>
                ))}

                <SectionHeader title="PREVIOUS PAYMENTS" />
                {payments.map((p) => (
                    <View key={p.id} style={styles.row}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.amount}>Rs {money(p.amount)}</Text>
                            <Text style={styles.muted}>{p.date} · {p.method}</Text>
                        </View>
                        <Text style={styles.muted}>Receipt</Text>
                    </View>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F3F0E8' },
    content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 40 },
    header: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 16 },
    eyebrow: { fontSize: 11, fontWeight: '600', letterSpacing: 1, color: '#7D5815' },
    title: { fontSize: 28, fontWeight: '600', color: '#14231D', letterSpacing: -0.5 },
    muted: { fontSize: 13, color: '#55655E' },
    panel: { backgroundColor: '#12352B', borderRadius: 14, paddingVertical: 18, paddingHorizontal: 20 },
    panelEyebrow: { fontSize: 11, fontWeight: '600', letterSpacing: 1, color: '#D9B26A' },
    panelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 6, marginBottom: 14 },
    panelLabel: { fontSize: 13, color: '#B9CDBF' },
    panelAmount: { fontSize: 34, fontWeight: '600', color: '#F6F2E7', letterSpacing: -0.5 },
    bar: { height: 6, borderRadius: 99, backgroundColor: 'rgba(246,242,231,0.18)', overflow: 'hidden' },
    barFill: { height: 6, backgroundColor: '#A9D5B7' },
    panelNote: { fontSize: 13, color: '#B9CDBF', marginTop: 8 },
    stack: { flexDirection: 'row', gap: 2, marginTop: 14, marginBottom: 10 },
    stackSeg: { height: 10 },
    legend: { flexDirection: 'row', gap: 16, marginBottom: 4 },
    count: { fontWeight: '700' },
    row: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#DDD8CB',
    },
    date: { fontSize: 14, fontWeight: '500', color: '#14231D' },
    amount: { fontSize: 14, fontWeight: '600', color: '#14231D' },
});