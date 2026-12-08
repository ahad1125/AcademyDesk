import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ForgotPasswordSheet from '../components/ForgotPasswordSheet';
import PrimaryButton from '../components/PrimaryButton';

export default function Login() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [forgotOpen, setForgotOpen] = useState(false);

    const handleLogin = () => {
        if (!email || !password) {
            setError('Enter your email and password.');
            return;
        }
        setError('');
        router.replace({ pathname: '/batches', params: { role: 'owner' } });
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView keyboardShouldPersistTaps="handled" bounces={false}>
                <View style={styles.hero}>
                    <SafeAreaView edges={['top']}>
                        <View style={styles.logo}>
                            <Text style={styles.logoText}>A</Text>
                        </View>
                        <Text style={styles.title}>AcademyDesk</Text>
                        <Text style={styles.tagline}>Attendance and fees for your tuition academy.</Text>
                    </SafeAreaView>
                </View>

                <View style={styles.form}>
                    <Text style={styles.heading}>Sign in</Text>

                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        style={styles.input}
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />

                    <Text style={styles.label}>Password</Text>
                    <TextInput
                        style={styles.input}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />

                    <Pressable style={styles.forgot} onPress={() => setForgotOpen(true)}>
                        <Text style={styles.forgotText}>Forgot password?</Text>
                    </Pressable>

                    {error !== '' && <Text style={styles.error}>{error}</Text>}

                    <PrimaryButton title="Log in" onPress={handleLogin} />

                    <Text style={styles.demoLabel}>DEMO ACCESS</Text>
                    <View style={styles.demoRow}>
                        <Pressable
                            style={styles.demoBtn}
                            onPress={() => router.replace({ pathname: '/batches', params: { role: 'owner' } })}
                        >
                            <Text style={styles.demoText}>Owner</Text>
                        </Pressable>
                        <Pressable
                            style={styles.demoBtn}
                            onPress={() => router.replace({ pathname: '/batches', params: { role: 'teacher' } })}
                        >
                            <Text style={styles.demoText}>Teacher</Text>
                        </Pressable>
                        <Pressable style={styles.demoBtn} onPress={() => router.replace('/parent')}>
                            <Text style={styles.demoText}>Parent</Text>
                        </Pressable>
                    </View>
                </View>
            </ScrollView>
            <ForgotPasswordSheet visible={forgotOpen} onClose={() => setForgotOpen(false)} />
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F3F0E8' },
    hero: { backgroundColor: '#12352B', paddingHorizontal: 24, paddingTop: 24, paddingBottom: 36 },
    logo: {
        width: 44, height: 44, borderRadius: 12, backgroundColor: '#F6F2E7',
        alignItems: 'center', justifyContent: 'center',
    },
    logoText: { fontSize: 24, fontWeight: '700', color: '#12352B' },
    title: { fontSize: 30, fontWeight: '600', color: '#F6F2E7', marginTop: 18 },
    tagline: { fontSize: 15, color: '#B9CDBF', marginTop: 4 },
    form: { padding: 24 },
    heading: { fontSize: 20, fontWeight: '600', color: '#14231D', marginBottom: 16 },
    label: { fontSize: 12, fontWeight: '600', color: '#55655E', marginBottom: 6 },
    input: {
        height: 52, borderRadius: 10, borderWidth: 1, borderColor: '#C9C3B3',
        backgroundColor: '#FBF9F4', paddingHorizontal: 14, fontSize: 15,
        color: '#14231D', marginBottom: 16,
    },
    error: { color: '#8F2417', fontSize: 13, fontWeight: '500', marginBottom: 12 },
    demoLabel: {
        fontSize: 11, fontWeight: '600', letterSpacing: 1, color: '#7D5815',
        marginTop: 32, marginBottom: 12,
    },
    demoRow: { flexDirection: 'row', gap: 8 },
    demoBtn: {
        flex: 1, height: 44, borderRadius: 10, borderWidth: 1, borderColor: '#C9C3B3',
        backgroundColor: '#FBF9F4', alignItems: 'center', justifyContent: 'center',
    },
    demoText: { fontSize: 13, fontWeight: '600', color: '#14231D' },
    forgot: { alignSelf: 'flex-end', height: 36, justifyContent: 'center', marginTop: -8, marginBottom: 8 },
    forgotText: { fontSize: 13, fontWeight: '600', color: '#1F5C4A' },
});