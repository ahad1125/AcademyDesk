import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function FormField({ label, error, ...inputProps }) {
    return (
        <View style={styles.wrap}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                style={[styles.input, error && styles.inputError]}
                placeholderTextColor="#8A958F"
                {...inputProps}
            />
            {!!error && <Text style={styles.error}>{error}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: { marginBottom: 14 },
    label: { fontSize: 12, fontWeight: '600', color: '#55655E', marginBottom: 6 },
    input: {
        minHeight: 52, borderRadius: 10, borderWidth: 1, borderColor: '#C9C3B3',
        backgroundColor: '#FFFFFF', paddingHorizontal: 14, fontSize: 15, color: '#14231D',
    },
    inputError: { borderColor: '#8F2417' },
    error: { fontSize: 12, fontWeight: '500', color: '#8F2417', marginTop: 4 },
});