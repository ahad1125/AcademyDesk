import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FormField from './FormField';
import FormSheet from './FormSheet';
import PrimaryButton from './PrimaryButton';

const empty = { name: '', parentName: '', phone: '', email: '', fee: '', discount: '' };

export default function AddStudentSheet({ visible, onClose, onSave }) {
    const [form, setForm] = useState(empty);
    const [errors, setErrors] = useState({});
    const set = (key) => (value) => setForm({ ...form, [key]: value });

    const fee = Number(form.fee);
    const discount = Number(form.discount || 0);
    const feeValid = fee > 0 && discount >= 0 && discount <= fee;

    const close = () => {
        setForm(empty);
        setErrors({});
        onClose();
    };

    const submit = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Enter the student’s name.';
        if (!form.parentName.trim()) e.parentName = 'Enter the parent’s name.';
        if (form.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a valid phone number.';
        if (!form.email.includes('@')) e.email = 'Enter a valid email.';
        if (!(fee > 0)) e.fee = 'Enter the monthly fee.';
        else if (discount < 0 || discount > fee) e.discount = 'Discount must be between 0 and the fee.';
        setErrors(e);
        if (Object.keys(e).length > 0) return;

        onSave({ id: String(Date.now()), name: form.name.trim(), phone: form.phone.trim() });
        close();
    };

    return (
        <FormSheet visible={visible} title="Add student" onClose={close}>
            <FormField label="Student name" value={form.name} onChangeText={set('name')} error={errors.name} placeholder="Ayesha Khan" />

            <Text style={styles.eyebrow}>PARENT ACCOUNT</Text>
            <FormField label="Parent name" value={form.parentName} onChangeText={set('parentName')} error={errors.parentName} />
            <FormField label="Parent phone" value={form.phone} onChangeText={set('phone')} error={errors.phone} keyboardType="phone-pad" placeholder="0301 7788990" />
            <FormField label="Parent email (login)" value={form.email} onChangeText={set('email')} error={errors.email} keyboardType="email-address" autoCapitalize="none" />

            <Text style={styles.eyebrow}>FEE</Text>
            <FormField label="Monthly fee (Rs)" value={form.fee} onChangeText={set('fee')} error={errors.fee} keyboardType="numeric" placeholder="3500" />
            <FormField label="Discount (Rs, optional)" value={form.discount} onChangeText={set('discount')} error={errors.discount} keyboardType="numeric" placeholder="0" />
            {feeValid && <Text style={styles.net}>Net monthly fee · Rs {(fee - discount).toLocaleString()}</Text>}

            <View style={{ marginTop: 6 }}>
                <PrimaryButton title="Add student" onPress={submit} />
            </View>
        </FormSheet>
    );
}

const styles = StyleSheet.create({
    eyebrow: { fontSize: 11, fontWeight: '600', letterSpacing: 1, color: '#7D5815', marginTop: 6, marginBottom: 10 },
    net: { fontSize: 13, fontWeight: '600', color: '#1F5C4A', marginBottom: 6 },
});