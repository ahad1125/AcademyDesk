import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LogoutButton from '../../../components/LogoutButton';

const students = [
    { id: '1', name: 'Bilal Ahmed', phone: '0312 3456780' },
    { id: '2', name: 'Zainab Fatima', phone: '0300 1122334' },
    { id: '3', name: 'Usman Tariq', phone: '0345 9988776' },
    { id: '4', name: 'Hira Malik', phone: '0321 5566778' },
    { id: '5', name: 'Daniyal Sheikh', phone: '0333 4455667' },
    { id: '6', name: 'Ayesha Khan', phone: '0301 7788990' },
];

export default function BatchStudents() {
    const router = useRouter();
    const { batchId, role } = useLocalSearchParams();
    const isOwner = role === 'owner';

    const initials = (name) => name.split(' ').map((w) => w[0]).join('');

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.top}>
                <Pressable style={styles.back} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={24} color="#14231D" />
                </Pressable>
                <View style={{ flex: 1 }}>
                    <Text style={styles.title}>Class 9 Maths</Text>
                    <Text style={styles.muted}>Mon, Wed, Fri · 4:00–5:30 PM · Sir Hamza Raza</Text>
                </View>
                <LogoutButton />
            </View>

            <FlatList
                data={students}
                keyExtractor={(item) => item.id}
                ListHeaderComponent={
                    <View style={styles.section}>
                        <Text style={styles.eyebrow}>STUDENTS · {students.length}</Text>
                    </View>
                }
                renderItem={({ item }) => (
                    <View style={styles.row}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>{initials(item.name)}</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.name}>{item.name}</Text>
                            <Text style={styles.muted}>Parent · {item.phone}</Text>
                        </View>
                    </View>
                )}
                contentContainerStyle={{ paddingHorizontal: 20 }}
            />

            <View style={styles.footer}>
                {isOwner && (
                    <Pressable style={styles.outlineBtn}>
                        <Text style={styles.outlineText}>Add student</Text>
                    </Pressable>
                )}
                <Pressable
                    style={styles.primaryBtn}
                    onPress={() => router.push({ pathname: '/batches/[batchId]/attendance', params: { batchId, role } })}
                >
                    <Text style={styles.primaryText}>Take attendance</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F3F0E8' },
    top: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8 },
    back: { width: 44, height: 44, marginLeft: -12, marginTop: -8, alignItems: 'center', justifyContent: 'center' },
    title: { fontSize: 24, fontWeight: '600', color: '#14231D', letterSpacing: -0.4 },
    muted: { fontSize: 13, color: '#55655E' },
    section: { paddingTop: 22, paddingBottom: 6, borderBottomWidth: 1, borderBottomColor: '#DDD8CB' },
    eyebrow: { fontSize: 11, fontWeight: '600', letterSpacing: 1, color: '#7D5815' },
    row: {
        flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14,
        borderBottomWidth: 1, borderBottomColor: '#DDD8CB',
    },
    avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#E3EAE2', alignItems: 'center', justifyContent: 'center' },
    avatarText: { fontSize: 13, fontWeight: '600', color: '#1F5C4A' },
    name: { fontSize: 15, fontWeight: '600', color: '#14231D' },
    footer: {
        flexDirection: 'row', gap: 10, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 12,
        borderTopWidth: 1, borderTopColor: '#DDD8CB', backgroundColor: '#F3F0E8',
    },
    outlineBtn: {
        height: 52, paddingHorizontal: 18, borderRadius: 12, borderWidth: 1, borderColor: '#C9C3B3',
        alignItems: 'center', justifyContent: 'center',
    },
    outlineText: { fontSize: 15, fontWeight: '600', color: '#1F5C4A' },
    primaryBtn: { flex: 1, height: 52, borderRadius: 12, backgroundColor: '#1F5C4A', alignItems: 'center', justifyContent: 'center' },
    primaryText: { fontSize: 15, fontWeight: '600', color: '#FFFFFF' },
});