import { useState } from 'react'
import {
    StyleSheet, Text, View, TextInput,
    TouchableOpacity
} from 'react-native'
import React from 'react'
import QRCode from 'react-native-qrcode-svg';

export default function Generate() {
    const [link, setLink] = useState('');
    const [qrValue, setQrValue] = useState('')

    const generateQR = () => {
        const value = link.trim();

        if (!value) return;

        setQrValue(value);
    };
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Link to QR Code</Text>

            <TextInput
                style={styles.input}
                placeholder="Enter your link"
                value={link}
                onChangeText={setLink}
                autoCapitalize="none"
                keyboardType="url"
            />

            <TouchableOpacity
                style={styles.button}
                onPress={generateQR}
            >
                <Text style={styles.buttonText}>Generate QR Code</Text>
            </TouchableOpacity>

            {qrValue !== '' && (
                <View style={styles.qrContainer}>
                    <QRCode
                        value={qrValue}
                        size={220}
                    />
                </View>
            )}
        </View>




    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        padding: 24,
        paddingTop: 80,
        backgroundColor: '#fff',
    },

    title: {
        // color : 'white',
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 30,
    },

    input: {
        // color: 'white',
        width: '100%',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 12,
        padding: 15,
        fontSize: 16,
    },

    button: {
        width: '100%',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 15,
        backgroundColor: '#f94343',
    },

    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },

    qrContainer: {
        marginTop: 40,
        padding: 20,
        backgroundColor: '#fff',
    },
});
