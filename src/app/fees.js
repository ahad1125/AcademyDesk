import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    KeyboardAvoidingView, Modal, Platform, Pressable, SectionList, StyleSheet, Text, TextInput, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Avatar from '../components/Avatar';
import PrimaryButton from '../components/PrimaryButton';
import SectionHeader from '../components/SectionHeader';
import StatusBadge from '../components/StatusBadge';

const initialStudents = [
    { id: '1', name: 'Bilal Ahmed', due: 3500, paid: 3500 },
    { id: '2', name: 'Zainab Fatima', due: 3500, paid: 2000 },
    { id: '3', name: 'Usman Tariq', due: 3500, paid: 0 },
    { id: '4', name: 'Hira Malik', due: 3000, paid: 3000 },
];

const methods = ['Cash', 'JazzCash', 'Easypaisa', 'Bank transfer'];

const money = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const statusOf = (s) => (s.paid >= s.due ? 'Paid' : s.paid > 0 ? 'Partial' : 'Unpaid');

export default function Fees() {
    const router = useRouter();
    const [students, setStudents] = useState(initialStudents);
    const [filter, setFilter] = useState('all');
    const [selected, setSelected] = useState(null);
    const [step, setStep] = useState('form');
    const [amount, setAmount] = useState('');
    const [method, setMethod] = useState('Cash');
    const [date, setDate] = useState('3 Dec 2026');
    const [formError, setFormError] = useState('');
    const [receipt, setReceipt] = useState(null);
    const [paymentCount, setPaymentCount] = useState(0);

    const totalDue = students.reduce((sum, s) => sum + s.due, 0);
    const collected = students.reduce((sum, s) => sum + s.paid, 0);
    const remaining = totalDue - collected;
    const pct = Math.round((collected / totalDue) * 100);

    const needs = students.filter((s) => s.paid < s.due);
    const settled = filter === 'all' ? students.filter((s) => s.paid >= s.due) : [];
    const sections = [
        { title: 'NEEDS ATTENTION', data: needs },
        { title: 'SETTLED', data: settled },
    ].filter((sec) => sec.data.length > 0);

    const openPayment = (student) => {
        setSelected(student);
        setStep('form');
        setAmount(String(student.due - student.paid));
        setMethod('Cash');
        setFormError('');
    };

    const closeSheet = () => setSelected(null);

    const savePayment = () => {
        if (!selected)
            return;
        const value = parseInt(amount, 10);
        const balance = selected.due - selected.paid;
        if (!value || value <= 0) {
            setFormError('Enter an amount greater than zero.');
            return;
        }
        if (value > balance) {
            setFormError('Amount is more than the remaining balance.');
            return;
        }
        setStudents(students.map((s) => (s.id === selected.id ? { ...s, paid: s.paid + value } : s)));
        setReceipt({
            number: 'AD-' + String(43 + paymentCount).padStart(4, '0'),
            name: selected.name,
            amount: value,
            method,
            date,
            balanceAfter: balance - value,
        });
        setPaymentCount(paymentCount + 1);
        setStep('receipt');
    };

    const renderHeader = () => (
        <View>
            <View style={styles.panel}>
                <View style={styles.monthRow}>
                    <Ionicons name="chevron-back" size={20} color="#F6F2E7" />
                    <Text style={styles.monthText}>DECEMBER 2026</Text>
                    <Ionicons name="chevron-forward" size={20} color="#F6F2E7" />
                </View>
                <Text style={styles.panelLabel}>Remaining this month</Text>
                <Text style={styles.panelAmount}>Rs {money(remaining)}</Text>
                <View style={styles.bar}>
                    <View style={[styles.barFill, { width: `${pct}%` }]} />
                </View>
                <Text style={styles.panelNote}>Rs {money(collected)} collected of Rs {money(totalDue)}</Text>
            </View>

            <View style={styles.tabs}>
                <Pressable style={[styles.tab, filter === 'all' && styles.tabActive]} onPress={() => setFilter('all')}>
                    <Text style={[styles.tabText, filter === 'all' && styles.tabTextActive]}>All · {students.length}</Text>
                </Pressable>
                <Pressable style={[styles.tab, filter === 'unpaid' && styles.tabActive]} onPress={() => setFilter('unpaid')}>
                    <Text style={[styles.tabText, filter === 'unpaid' && styles.tabTextActive]}>Unpaid · {needs.length}</Text>
                </Pressable>
            </View>
        </View>
    );

    const renderStudent = ({ item }) => {
        const balance = item.due - item.paid;
        return (
            <View style={styles.row}>
                <Avatar name={item.name} />
                <View style={{ flex: 1 }}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.muted}>Due Rs {money(item.due)} · Paid Rs {money(item.paid)}</Text>
                    {balance > 0 && (
                        <View style={styles.actions}>
                            <Pressable style={styles.actionBtn} onPress={() => openPayment(item)}>
                                <Text style={styles.actionText}>Record payment</Text>
                            </Pressable>
                            <Pressable style={styles.actionBtn}>
                                <Ionicons name="chatbubble-outline" size={16} color="#55655E" />
                                <Text style={[styles.actionText, { color: '#55655E' }]}>Remind</Text>
                            </Pressable>
                        </View>
                    )}
                </View>
                <View style={styles.right}>
                    <Text style={styles.name}>Rs {money(balance)}</Text>
                    <StatusBadge status={statusOf(item)} />
                </View>
            </View>
        );
    };

    const selectedBalance = selected ? selected.due - selected.paid : 0;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.top}>
                <Pressable style={styles.back} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={24} color="#14231D" />
                </Pressable>
                <View style={{ flex: 1 }}>
                    <Text style={styles.title}>Fees</Text>
                    <Text style={styles.muted}>Al-Noor Academy</Text>
                </View>
            </View>

            <SectionList
                sections={sections}
                keyExtractor={(item) => item.id}
                renderItem={renderStudent}
                renderSectionHeader={({ section }) => <SectionHeader title={section.title} />}
                ListHeaderComponent={renderHeader}
                ListEmptyComponent={<Text style={styles.emptyText}>Everyone has paid for this month.</Text>}
                stickySectionHeadersEnabled={false}
                contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
            />

            <Modal visible={selected !== null} transparent animationType="slide" onRequestClose={closeSheet}>
                <KeyboardAvoidingView style={styles.scrim} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                    <Pressable style={{ flex: 1 }} onPress={closeSheet} />
                    <View style={styles.sheet}>
                        <View style={styles.handle} />

                        {step === 'form' && selected && (
                            <View>
                                <Text style={styles.sheetTitle}>Record payment</Text>
                                <View style={[styles.row, { borderBottomWidth: 1 }]}>
                                    <Avatar name={selected.name} />
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.name}>{selected.name}</Text>
                                        <Text style={styles.muted}>December · balance Rs {money(selectedBalance)}</Text>
                                    </View>
                                </View>

                                <Text style={styles.label}>Amount</Text>
                                <View style={styles.amountBox}>
                                    <Text style={styles.rs}>Rs</Text>
                                    <TextInput
                                        style={styles.amountInput}
                                        value={amount}
                                        onChangeText={setAmount}
                                        keyboardType="number-pad"
                                    />
                                </View>
                                {formError !== '' && <Text style={styles.error}>{formError}</Text>}

                                <Text style={styles.label}>Method</Text>
                                <View style={styles.chips}>
                                    {methods.map((m) => (
                                        <Pressable key={m} style={[styles.chip, method === m && styles.chipActive]} onPress={() => setMethod(m)}>
                                            {method === m && <Ionicons name="checkmark" size={16} color="#1F5C4A" />}
                                            <Text style={[styles.chipText, method === m && { color: '#1F5C4A' }]}>{m}</Text>
                                        </Pressable>
                                    ))}
                                </View>

                                <Text style={styles.label}>Date</Text>
                                <TextInput style={styles.input} value={date} onChangeText={setDate} />

                                <View style={{ marginTop: 20 }}>
                                    <PrimaryButton title="Save payment" onPress={savePayment} />
                                </View>
                            </View>
                        )}

                        {step === 'receipt' && receipt && (
                            <View>
                                <View style={styles.successCircle}>
                                    <Ionicons name="checkmark" size={26} color="#FFFFFF" />
                                </View>
                                <Text style={[styles.sheetTitle, { textAlign: 'center' }]}>Payment recorded</Text>
                                <Text style={[styles.muted, { textAlign: 'center', marginTop: 2 }]}>
                                    {receipt.balanceAfter === 0
                                        ? 'December fee is now fully paid'
                                        : `Rs ${money(receipt.balanceAfter)} still remaining`}
                                </Text>

                                <View style={{ marginTop: 16 }}>
                                    <SectionHeader title={`RECEIPT ${receipt.number}`} />
                                    <View style={styles.receiptRow}><Text style={styles.muted}>Student</Text><Text style={styles.receiptValue}>{receipt.name}</Text></View>
                                    <View style={styles.receiptRow}><Text style={styles.muted}>Month</Text><Text style={styles.receiptValue}>December 2026</Text></View>
                                    <View style={styles.receiptRow}><Text style={styles.muted}>Method</Text><Text style={styles.receiptValue}>{receipt.method}</Text></View>
                                    <View style={styles.receiptRow}><Text style={styles.muted}>Date</Text><Text style={styles.receiptValue}>{receipt.date}</Text></View>
                                    <View style={styles.receiptRow}><Text style={styles.muted}>Amount paid</Text><Text style={[styles.receiptValue, { fontSize: 17 }]}>Rs {money(receipt.amount)}</Text></View>
                                </View>

                                <View style={styles.buttonRow}>
                                    <Pressable style={styles.outlineBtn}>
                                        <Ionicons name="chatbubble-outline" size={18} color="#1F5C4A" />
                                        <Text style={styles.outlineText}>WhatsApp</Text>
                                    </Pressable>
                                    <View style={{ flex: 1 }}>
                                        <PrimaryButton title="Done" onPress={closeSheet} />
                                    </View>
                                </View>
                            </View>
                        )}
                    </View>
                </KeyboardAvoidingView>
            </Modal>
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
    panel: { backgroundColor: '#12352B', borderRadius: 14, paddingVertical: 18, paddingHorizontal: 20, marginTop: 8 },
    monthRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    monthText: { fontSize: 11, fontWeight: '600', letterSpacing: 1, color: '#D9B26A' },
    panelLabel: { fontSize: 13, color: '#B9CDBF', marginTop: 10 },
    panelAmount: { fontSize: 36, fontWeight: '600', color: '#F6F2E7', marginTop: 2, marginBottom: 14, letterSpacing: -0.5 },
    bar: { height: 6, borderRadius: 99, backgroundColor: 'rgba(246,242,231,0.18)', overflow: 'hidden' },
    barFill: { height: 6, backgroundColor: '#A9D5B7' },
    panelNote: { fontSize: 13, color: '#B9CDBF', marginTop: 8 },
    tabs: { flexDirection: 'row', gap: 24, borderBottomWidth: 1, borderBottomColor: '#DDD8CB', marginTop: 8 },
    tab: { paddingVertical: 12 },
    tabActive: { borderBottomWidth: 2, borderBottomColor: '#1F5C4A', marginBottom: -1 },
    tabText: { fontSize: 15, fontWeight: '500', color: '#55655E' },
    tabTextActive: { fontWeight: '600', color: '#1F5C4A' },
    row: {
        flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingVertical: 14,
        borderBottomWidth: 1, borderBottomColor: '#DDD8CB',
    },
    actions: { flexDirection: 'row', gap: 18, marginTop: 2 },
    actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 32 },
    actionText: { fontSize: 13, fontWeight: '600', color: '#1F5C4A' },
    right: { alignItems: 'flex-end', gap: 4 },
    emptyText: { fontSize: 14, color: '#55655E', textAlign: 'center', paddingTop: 32 },
    scrim: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(18,53,43,0.55)' },
    sheet: {
        backgroundColor: '#FBF9F4', borderTopLeftRadius: 20, borderTopRightRadius: 20,
        paddingHorizontal: 20, paddingTop: 10, paddingBottom: 32,
    },
    handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: '#C9C3B3', alignSelf: 'center', marginBottom: 16 },
    sheetTitle: { fontSize: 20, fontWeight: '600', color: '#14231D' },
    label: { fontSize: 12, fontWeight: '600', color: '#55655E', marginTop: 16, marginBottom: 6 },
    amountBox: {
        flexDirection: 'row', alignItems: 'center', height: 60, borderWidth: 2, borderColor: '#1F5C4A',
        borderRadius: 10, backgroundColor: '#FBF9F4', paddingHorizontal: 16,
    },
    rs: { fontSize: 14, fontWeight: '600', color: '#55655E', marginRight: 8 },
    amountInput: { flex: 1, fontSize: 24, fontWeight: '600', color: '#14231D' },
    error: { color: '#8F2417', fontSize: 13, fontWeight: '500', marginTop: 8 },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: {
        width: '48.5%', height: 44, borderRadius: 10, borderWidth: 1, borderColor: '#C9C3B3',
        backgroundColor: '#FBF9F4', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    },
    chipActive: { borderColor: '#1F5C4A', backgroundColor: '#E3EAE2' },
    chipText: { fontSize: 13, fontWeight: '600', color: '#14231D' },
    input: {
        height: 52, borderRadius: 10, borderWidth: 1, borderColor: '#C9C3B3',
        backgroundColor: '#FBF9F4', paddingHorizontal: 14, fontSize: 15, color: '#14231D',
    },
    successCircle: {
        width: 48, height: 48, borderRadius: 24, backgroundColor: '#1F5C4A',
        alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: 12,
    },
    receiptRow: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#DDD8CB',
    },
    receiptValue: { fontSize: 14, fontWeight: '600', color: '#14231D' },
    buttonRow: { flexDirection: 'row', gap: 10, marginTop: 20 },
    outlineBtn: {
        height: 52, paddingHorizontal: 18, borderRadius: 12, borderWidth: 1, borderColor: '#C9C3B3',
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    },
    outlineText: { fontSize: 15, fontWeight: '600', color: '#1F5C4A' },
});