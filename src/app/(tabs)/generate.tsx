import { useRef, useState } from 'react'
import {
    Alert, ActivityIndicator, StyleSheet, Text, View, TextInput,
    TouchableOpacity
} from 'react-native'
import React from 'react'
import QRCode from 'react-native-qrcode-svg';
import * as FileSystem from 'expo-file-system/legacy';
import * as MediaLibrary from 'expo-media-library/legacy';

export default function Generate() {
    const [link, setLink] = useState('');
    const [qrValue, setQrValue] = useState('')
    const [isSaving, setIsSaving] = useState(false);
    const qrCodeRef = useRef<any>(null);

    const generateQR = () => {
        const value = link.trim();

        if (!value) return;

        setQrValue(value);
    };

    const downloadQR = async () => {
        if (!qrCodeRef.current || isSaving) return;

        try {
            setIsSaving(true);
            const base64 = await new Promise<string>((resolve) => {
                qrCodeRef.current.toDataURL(resolve);
            });
            const permission = await MediaLibrary.requestPermissionsAsync(true);

            if (permission.status !== 'granted') {
                Alert.alert('Permission needed', 'Allow photo access to save the QR code.');
                return;
            }

            const fileUri = `${FileSystem.cacheDirectory}qr-code-${Date.now()}.png`;
            await FileSystem.writeAsStringAsync(fileUri, base64, {
                encoding: FileSystem.EncodingType.Base64,
            });
            await MediaLibrary.createAssetAsync(fileUri);
            Alert.alert('Saved', 'Your QR code was saved to your photos.');
        } catch {
            Alert.alert('Could not save QR code', 'Please try again.');
        } finally {
            setIsSaving(false);
        }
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
                        getRef={(ref) => { qrCodeRef.current = ref; }}
                        value={qrValue}
                        size={220}
                    />
                    <TouchableOpacity
                        style={[styles.button, styles.downloadButton]}
                        onPress={downloadQR}
                        disabled={isSaving}>
                        {isSaving ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.buttonText}>Download QR Code</Text>
                        )}
                    </TouchableOpacity>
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
        width: '100%',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#fff',
    },

    downloadButton: {
        marginTop: 24,
    },
});
