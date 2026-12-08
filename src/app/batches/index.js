import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AddBatchSheet from '../../components/AddBatchSheet';
import AddTeacherSheet from '../../components/AddTeacherSheet';
import EmptyState from '../../components/EmptyState';
import ErrorState from '../../components/ErrorState';
import LoadingState from '../../components/LoadingState';
import LogoutButton from '../../components/LogoutButton';
import SectionHeader from '../../components/SectionHeader';
import Toast from '../../components/Toast';

const initialBatches = [
    { id: '1', name: 'Class 9 Maths', initial: 'M', schedule: 'Mon, Wed, Fri · 4:00–5:30 PM', teacher: 'Sir Hamza Raza', students: 6 },
    { id: '2', name: 'Class 10 Physics', initial: 'P', schedule: 'Tue, Thu · 5:00–6:30 PM', teacher: 'Miss Sana Iqbal', students: 11 },
    { id: '3', name: 'FSc Part 1 Chemistry', initial: 'C', schedule: 'Mon–Thu · 6:30–7:30 PM', teacher: 'Sir Hamza Raza', students: 9 },
];

const today = [
    { id: '2', name: 'Class 10 Physics', time: '5:00 PM' },
    { id: '3', name: 'FSc Part 1 Chemistry', time: '6:30 PM' },
];

const demoOrder = ['ready', 'loading', 'empty', 'error'];

export default function Batches() {
    const router = useRouter();
    const { role } = useLocalSearchParams();
    const isOwner = role === 'owner';

    const [batches, setBatches] = useState(initialBatches);
    const [uiState, setUiState] = useState('ready');
    const [batchOpen, setBatchOpen] = useState(false);
    const [teacherOpen, setTeacherOpen] = useState(false);
    const [toast, setToast] = useState('');

    const state = uiState === 'ready' && batches.length === 0 ? 'empty' : uiState;

    const cycleDemoState = () => {
        const next = demoOrder[(demoOrder.indexOf(uiState) + 1) % demoOrder.length];
        setUiState(next);
    };

    const retry = () => {
        setUiState('loading');
        setTimeout(() => setUiState('ready'), 1200);
    };

    const renderHeader = () => (
        <View>
            <View style={styles.panel}>
                <Text style={styles.panelEyebrow}>THURSDAY 3 DECEMBER</Text>
                <Text style={styles.panelTitle}>{today.length} classes today</Text>
                {today.map((c) => (
                    <View key={c.id} style={styles.panelRow}>
                        <Text style={styles.panelName}>{c.name}</Text>
                        <Text style={styles.panelTime}>{c.time}</Text>
                    </View>
                ))}
            </View>
            <SectionHeader
                title={`ALL BATCHES · ${batches.length}`}
                right={
                    isOwner && (
                        <Pressable onPress={() => setTeacherOpen(true)} hitSlop={8}>
                            <Text style={styles.link}>Add teacher</Text>
                        </Pressable>
                    )
                }
            />
        </View>
    );

    const renderEmpty = () => {
        if (state === 'loading') return <LoadingState />;
        if (state === 'error') return <ErrorState title="Couldn’t load batches" onRetry={retry} />;
        return (
            <EmptyState
                title="No batches yet"
                message="Create your first batch to add students and start taking attendance."
                actionLabel={isOwner ? 'Add batch' : undefined}
                onAction={() => setBatchOpen(true)}
            />
        );
    };

    const renderBatch = ({ item }) => (
        <Pressable
            style={styles.row}
            onPress={() => router.push({ pathname: '/batches/[batchId]', params: { batchId: item.id, role } })}
        >
            <View style={styles.tile}>
                <Text style={styles.tileText}>{item.initial}</Text>
            </View>
            <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.muted}>{item.schedule}</Text>
                <Text style={styles.muted}>{item.teacher}</Text>
            </View>
            <View style={styles.count}>
                <Ionicons name="people-outline" size={16} color="#55655E" />
                <Text style={styles.muted}>{item.students}</Text>
                <Ionicons name="chevron-forward" size={16} color="#55655E" />
            </View>
        </Pressable>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <View style={{ flex: 1 }}>
                    <Text style={styles.eyebrow}>AL-NOOR ACADEMY</Text>
                    <Pressable onLongPress={cycleDemoState} delayLongPress={600}>
                        <Text style={styles.title}>Batches</Text>
                    </Pressable>
                </View>
                <View style={styles.headerActions}>
                    {isOwner && (
                        <Pressable style={styles.feesBtn} onPress={() => router.push('/fees')}>
                            <Text style={styles.feesText}>Fees</Text>
                        </Pressable>
                    )}
                    <LogoutButton />
                </View>
            </View>

            <FlatList
                data={state === 'ready' ? batches : []}
                keyExtractor={(item) => item.id}
                renderItem={renderBatch}
                ListHeaderComponent={state === 'ready' ? renderHeader : null}
                ListEmptyComponent={renderEmpty}
                contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 110 }}
            />

            {isOwner && state === 'ready' && (
                <Pressable style={styles.fab} onPress={() => setBatchOpen(true)}>
                    <Ionicons name="add" size={22} color="#FFFFFF" />
                    <Text style={styles.fabText}>New batch</Text>
                </Pressable>
            )}

            <AddBatchSheet
                visible={batchOpen}
                onClose={() => setBatchOpen(false)}
                onSave={(b) => {
                    setBatches([...batches, b]);
                    setUiState('ready');
                    setToast('Batch created');
                }}
            />
            <AddTeacherSheet
                visible={teacherOpen}
                onClose={() => setTeacherOpen(false)}
                onSave={(t) => setToast(`${t.name} added as a teacher`)}
            />
            <Toast message={toast} onHide={() => setToast('')} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F3F0E8' },
    header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 12 },
    headerActions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    eyebrow: { fontSize: 11, fontWeight: '600', letterSpacing: 1, color: '#7D5815' },
    title: { fontSize: 28, fontWeight: '600', color: '#14231D', letterSpacing: -0.5 },
    feesBtn: {
        height: 44, paddingHorizontal: 16, borderRadius: 10, borderWidth: 1, borderColor: '#C9C3B3',
        backgroundColor: '#FBF9F4', alignItems: 'center', justifyContent: 'center',
    },
    feesText: { fontSize: 13, fontWeight: '600', color: '#14231D' },
    link: { fontSize: 13, fontWeight: '600', color: '#1F5C4A' },
    panel: { backgroundColor: '#12352B', borderRadius: 14, paddingVertical: 18, paddingHorizontal: 20, marginTop: 8 },
    panelEyebrow: { fontSize: 11, fontWeight: '600', letterSpacing: 1, color: '#D9B26A' },
    panelTitle: { fontSize: 22, fontWeight: '600', color: '#F6F2E7', marginTop: 4, marginBottom: 14 },
    panelRow: {
        flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8,
        borderTopWidth: 1, borderTopColor: 'rgba(246,242,231,0.16)',
    },
    panelName: { fontSize: 14, color: '#F6F2E7' },
    panelTime: { fontSize: 13, color: '#B9CDBF' },
    row: {
        flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14,
        borderBottomWidth: 1, borderBottomColor: '#DDD8CB',
    },
    tile: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#E3EAE2', alignItems: 'center', justifyContent: 'center' },
    tileText: { fontSize: 16, fontWeight: '600', color: '#1F5C4A' },
    name: { fontSize: 15, fontWeight: '600', color: '#14231D' },
    muted: { fontSize: 13, color: '#55655E' },
    count: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    fab: {
        position: 'absolute', right: 20, bottom: 32, height: 48, paddingHorizontal: 20, borderRadius: 12,
        backgroundColor: '#1F5C4A', flexDirection: 'row', alignItems: 'center', gap: 8,
    },
    fabText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
});