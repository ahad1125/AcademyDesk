import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FormField from './FormField';
import FormSheet from './FormSheet';
import PrimaryButton from './PrimaryButton';

export default function ForgotPasswordSheet({ visible, onClose }) {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [sent, setSent] = useState(false);

    const close = () => {
        setEmail('');
        setError('');
        setSent(false);
        onClose();
    };

    const submit = () => {
        if (!email.includes('@') || !email.includes('.')) {
            setError('Enter a valid email address.');
            return;
        }
        setError('');
        setSent(true);
    };

    return (
        <FormSheet visible={visible} title={sent ? 'Check your inbox' : 'Reset password'} onClose={close}>
            {sent ? (
                <View style={styles.done}>
                    <View style={styles.check}>
                        <Ionicons name="checkmark" size={28} color="#FFFFFF" />
                    </View>
                    <Text style={styles.message}>
                        If an account exists for {email.trim()}, a reset link is on its way.
                    </Text>
                    <View style={{ alignSelf: 'stretch', marginTop: 20 }}>
                        <PrimaryButton title="Done" onPress={close} />
                    </View>
                </View>
            ) : (
                <>
                    <Text style={styles.message}>Enter your email and we’ll send you a link to reset your password.</Text>
                    <View style={{ height: 14 }} />
                    <FormField
                        label="Email"
                        value={email}
                        onChangeText={setEmail}
                        error={error}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    <PrimaryButton title="Send reset link" onPress={submit} />
                </>
            )}
        </FormSheet>
    );
}

const styles = StyleSheet.create({
    message: { fontSize: 14, color: '#55655E', lineHeight: 20, textAlign: 'left' },
    done: { alignItems: 'center', paddingTop: 4 },
    check: {
        width: 56, height: 56, borderRadius: 28, backgroundColor: '#1F5C4A',
        alignItems: 'center', justifyContent: 'center', marginBottom: 14,
    },
});