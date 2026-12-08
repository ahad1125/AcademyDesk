import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Avatar from '../../../components/Avatar';
import EditReasonSheet from '../../../components/EditReasonSheet';

const students = [
    { id: '1', name: 'Bilal Ahmed' },
    { id: '2', name: 'Zainab Fatima' },
    { id: '3', name: 'Usman Tariq' },
    { id: '4', name: 'Hira Malik' },
    { id: '5', name: 'Daniyal Sheikh' },
    { id: '6', name: 'Ayesha Khan' },
];

const options = [
    { key: 'P', label: 'Present', bg: '#D6EBDD', text: '#14613A', bar: '#2E8B5B' },
    { key: 'L', label: 'Late', bg: '#F6E3B5', text: '#6B4300', bar: '#D9A23A' },
    { key: 'A', label: 'Absent', bg: '#F4D4CE', text: '#8F2417', bar: '#B5473A' },
];

const labelOf = (key) => options.find((o) => o.key === key)?.label;

export default function Attendance() {
    const router = useRouter();

    const [statuses, setStatuses] = useState({});
    const [saved, setSaved] = useState(false);
    const [pending, setPending] = useState(null);
    const [edits, setEdits] = useState([]);

    const markedCount = Object.keys(statuses).length;
    const allMarked = markedCount === students.length;
    const countOf = (key) => Object.values(statuses).filter((v) => v === key).length;

    const pendingStudent = pending ? students.find((s) => s.id === pending.id) : null;

    const setStatus = (id, key) => {
        if (statuses[id] === key) return;
        if (saved) {
            setPending({ id, key });
            return;
        }
        setStatuses({ ...statuses, [id]: key });
    };

    const markAllPresent = () => {
        const all = students.reduce((acc, s) => ({ ...acc, [s.id]: 'P' }), {});
        setStatuses(all);
    };

    const confirmEdit = (reason) => {
        if (!pending) return;
        setEdits([
            { name: pendingStudent.name, from: labelOf(statuses[pending.id]), to: labelOf(pending.key), reason },
            ...edits,
        ]);
        setStatuses({ ...statuses, [pending.id]: pending.key });
        setPending(null);
    };

    const renderHeader = () => (
        <View>
            <View style={styles.summaryRow}>
                <Text style={styles.name}>{markedCount} of {students.length} marked</Text>
                <Text style={styles.muted}>
                    {saved ? 'Saved' : allMarked ? 'Ready to save' : 'Mark every student'}
                </Text>
            </View>
            <View style={styles.strip}>
                {students.map((s) => {
                    const opt = options.find((o) => o.key === statuses[s.id]);
                    return <View key={s.id} style={[styles.stripSeg, { backgroundColor: opt ? opt.bar : '#DDD8CB' }]} />;
                })}
            </View>
            <Text style={styles.muted}>
                {countOf('P')} present · {countOf('L')} late · {countOf('A')} absent
            </Text>
            <View style={styles.section}>
                <Text style={styles.eyebrow}>ROSTER</Text>
                {!saved && (
                    <Pressable style={styles.markAll} onPress={markAllPresent}>
                        <Ionicons name="checkmark" size={16} color="#1F5C4A" />
                        <Text style={styles.markAllText}>Mark all present</Text>
                    </Pressable>
                )}
            </View>
        </View>
    );

    const renderStudent = ({ item }) => (
        <View style={styles.row}>
            <Avatar name={item.name} size={32} />
            <Text style={[styles.name, { flex: 1, fontSize: 14 }]}>{item.name}</Text>
            <View style={styles.seg}>
                {options.map((o, index) => {
                    const active = statuses[item.id] === o.key;
                    return (
                        <Pressable
                            key={o.key}
                            style={[styles.segBtn, index > 0 && styles.segDivider, active && { backgroundColor: o.bg }]}
                            onPress={() => setStatus(item.id, o.key)}
                        >
                            <Text style={[styles.segText, active && { color: o.text }]}>{o.label}</Text>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.top}>
                <Pressable style={styles.back} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={24} color="#14231D" />
                </Pressable>
                <View style={{ flex: 1 }}>
                    <Text style={styles.title}>Attendance</Text>
                    <Text style={styles.muted}>Class 9 Maths · Thu 3 Dec 2026</Text>
                </View>
            </View>

            <FlatList
                data={students}
                extraData={statuses}
                keyExtractor={(item) => item.id}
                ListHeaderComponent={renderHeader}
                renderItem={renderStudent}
                contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8 }}
            />

            <View style={styles.footer}>
                {saved && (
                    <View style={styles.success}>
                        <Ionicons name="checkmark-circle" size={18} color="#14613A" />
                        <Text style={styles.successText}>Attendance saved. Changes now need a reason.</Text>
                    </View>
                )}
                {edits.length > 0 && (
                    <Text style={styles.editNote}>
                        Edited {edits[0].name}: {edits[0].from} → {edits[0].to} · {edits[0].reason}
                    </Text>
                )}
                <Pressable
                    style={[styles.saveBtn, !allMarked && styles.saveDisabled, saved && styles.savedBtn]}
                    disabled={!allMarked || saved}
                    onPress={() => setSaved(true)}
                >
                    <Ionicons name="checkmark" size={20} color={saved ? '#14613A' : '#FFFFFF'} />
                    <Text style={[styles.saveText, saved && { color: '#14613A' }]}>
                        {saved ? 'Saved' : 'Save attendance'}
                    </Text>
                </Pressable>
            </View>

            <EditReasonSheet
                visible={pending !== null}
                studentName={pendingStudent?.name}
                from={pending ? labelOf(statuses[pending.id]) : ''}
                to={pending ? labelOf(pending.key) : ''}
                onCancel={() => setPending(null)}
                onConfirm={confirmEdit}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F3F0E8' },
    top: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8 },
    back: { width: 44, height: 44, marginLeft: -12, marginTop: -8, alignItems: 'center', justifyContent: 'center' },
    title: { fontSize: 24, fontWeight: '600', color: '#14231D', letterSpacing: -0.4 },
    muted: { fontSize: 13, color: '#55655E' },
    name: { fontSize: 15, fontWeight: '600', color: '#14231D' },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    strip: { flexDirection: 'row', gap: 4, marginTop: 10, marginBottom: 8 },
    stripSeg: { flex: 1, height: 8, borderRadius: 4 },
    section: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        marginTop: 18, paddingBottom: 2, borderBottomWidth: 1, borderBottomColor: '#DDD8CB', minHeight: 34,
    },
    eyebrow: { fontSize: 11, fontWeight: '600', letterSpacing: 1, color: '#7D5815' },
    markAll: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 32 },
    markAllText: { fontSize: 13, fontWeight: '600', color: '#1F5C4A' },
    row: {
        flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10,
        borderBottomWidth: 1, borderBottomColor: '#DDD8CB',
    },
    seg: {
        flexDirection: 'row', borderWidth: 1, borderColor: '#C9C3B3', borderRadius: 10,
        overflow: 'hidden', backgroundColor: '#FBF9F4',
    },
    segBtn: { width: 60, height: 44, alignItems: 'center', justifyContent: 'center' },
    segDivider: { borderLeftWidth: 1, borderLeftColor: '#C9C3B3' },
    segText: { fontSize: 12, fontWeight: '600', color: '#55655E' },
    footer: {
        paddingHorizontal: 20, paddingTop: 12, paddingBottom: 12,
        borderTopWidth: 1, borderTopColor: '#DDD8CB', backgroundColor: '#F3F0E8',
    },
    success: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
    successText: { fontSize: 13, fontWeight: '600', color: '#14613A' },
    editNote: { fontSize: 12, color: '#7D5815', marginBottom: 10 },
    saveBtn: {
        height: 52, borderRadius: 12, backgroundColor: '#1F5C4A',
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    },
    saveDisabled: { backgroundColor: '#A9BDB5' },
    savedBtn: { backgroundColor: '#D6EBDD' },
    saveText: { fontSize: 15, fontWeight: '600', color: '#FFFFFF' },
});