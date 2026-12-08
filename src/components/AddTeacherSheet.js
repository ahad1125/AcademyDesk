import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FormField from './FormField';
import FormSheet from './FormSheet';
import PrimaryButton from './PrimaryButton';

const empty = { name: '', email: '', password: '' };

export default function AddTeacherSheet({ visible, onClose, onSave }) {
    const [form, setForm] = useState(empty);
    const [errors, setErrors] = useState({});
    const set = (key) => (value) => setForm({ ...form, [key]: value });

    const close = () => {
        setForm(empty);
        setErrors({});
        onClose();
    };

    const submit = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Enter the teacher’s name.';
        if (!form.email.includes('@')) e.email = 'Enter a valid email.';
        if (form.password.length < 6) e.password = 'Use at least 6 characters.';
        setErrors(e);
        if (Object.keys(e).length > 0) return;

        onSave({ id: String(Date.now()), name: form.name.trim(), email: form.email.trim() });
        close();
    };

    return (
        <FormSheet visible={visible} title="Add teacher" onClose={close}>
            <FormField label="Full name" value={form.name} onChangeText={set('name')} error={errors.name} placeholder="Sir Hamza Raza" />
            <FormField label="Email (login)" value={form.email} onChangeText={set('email')} error={errors.email} keyboardType="email-address" autoCapitalize="none" />
            <FormField label="Temporary password" value={form.password} onChangeText={set('password')} error={errors.password} secureTextEntry />
            <Text style={styles.hint}>Share this password with the teacher. They can change it after their first login.</Text>
            <View style={{ marginTop: 6 }}>
                <PrimaryButton title="Add teacher" onPress={submit} />
            </View>
        </FormSheet>
    );
}

const styles = StyleSheet.create({
    hint: { fontSize: 12, color: '#55655E', marginBottom: 10, lineHeight: 17 },
});