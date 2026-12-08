import { useState } from 'react';
import { View } from 'react-native';
import FormField from './FormField';
import FormSheet from './FormSheet';
import PrimaryButton from './PrimaryButton';

const empty = { name: '', subject: '', schedule: '', teacher: '' };

export default function AddBatchSheet({ visible, onClose, onSave }) {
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
        if (!form.name.trim()) e.name = 'Enter a batch name.';
        if (!form.subject.trim()) e.subject = 'Enter a subject.';
        if (!form.schedule.trim()) e.schedule = 'Enter the schedule.';
        if (!form.teacher.trim()) e.teacher = 'Enter the teacher’s name.';
        setErrors(e);
        if (Object.keys(e).length > 0) return;

        onSave({
            id: String(Date.now()),
            name: form.name.trim(),
            initial: form.subject.trim()[0].toUpperCase(),
            schedule: form.schedule.trim(),
            teacher: form.teacher.trim(),
            students: 0,
        });
        close();
    };

    return (
        <FormSheet visible={visible} title="New batch" onClose={close}>
            <FormField label="Batch name" value={form.name} onChangeText={set('name')} error={errors.name} placeholder="Class 8 English" />
            <FormField label="Subject" value={form.subject} onChangeText={set('subject')} error={errors.subject} placeholder="English" />
            <FormField label="Schedule" value={form.schedule} onChangeText={set('schedule')} error={errors.schedule} placeholder="Mon, Wed · 4:00–5:00 PM" />
            <FormField label="Teacher" value={form.teacher} onChangeText={set('teacher')} error={errors.teacher} placeholder="Miss Sana Iqbal" />
            <View style={{ marginTop: 6 }}>
                <PrimaryButton title="Create batch" onPress={submit} />
            </View>
        </FormSheet>
    );
}