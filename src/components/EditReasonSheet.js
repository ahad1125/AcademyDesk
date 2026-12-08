import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import FormField from './FormField';
import FormSheet from './FormSheet';
import PrimaryButton from './PrimaryButton';

const quickReasons = ['Marked by mistake', 'Student arrived late', 'Parent informed us'];

export default function EditReasonSheet({ visible, studentName, from, to, onCancel, onConfirm }) {
    const [reason, setReason] = useState('');
    const [error, setError] = useState('');

    const cancel = () => {
        setReason('');
        setError('');
        onCancel();
    };

    const confirm = () => {
        if (reason.trim().length < 3) {
            setError('Add a short reason for this change.');
            return;
        }
        onConfirm(reason.trim());
        setReason('');
        setError('');
    };

    return (
        <FormSheet visible={visible} title="Edit saved attendance" onClose={cancel}>
            <Text style={styles.change}>
                {studentName}: <Text style={styles.from}>{from}</Text> → <Text style={styles.to}>{to}</Text>
            </Text>
            <Text style={styles.hint}>Saved attendance can only be changed with a reason.</Text>

            <View style={styles.chips}>
                {quickReasons.map((q) => (
                    <Pressable
                        key={q}
                        style={[styles.chip, reason === q && styles.chipActive]}
                        onPress={() => { setReason(q); setError(''); }}
                    >
                        <Text style={[styles.chipText, reason === q && styles.chipTextActive]}>{q}</Text>
                    </Pressable>
                ))}
            </View>

            <FormField
                label="Reason"
                value={reason}
                onChangeText={(t) => { setReason(t); setError(''); }}
                error={error}
                placeholder="Why is this changing?"
            />
            <PrimaryButton title="Save change" onPress={confirm} />
        </FormSheet>
    );
}

const styles = StyleSheet.create({
    change: { fontSize: 16, fontWeight: '600', color: '#14231D' },
    from: { color: '#55655E' },
    to: { color: '#1F5C4A' },
    hint: { fontSize: 13, color: '#55655E', marginTop: 4, marginBottom: 14 },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
    chip: {
        paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, borderWidth: 1,
        borderColor: '#C9C3B3', backgroundColor: '#FBF9F4',
    },
    chipActive: { backgroundColor: '#E3EAE2', borderColor: '#1F5C4A' },
    chipText: { fontSize: 13, fontWeight: '500', color: '#14231D' },
    chipTextActive: { color: '#1F5C4A', fontWeight: '600' },
});