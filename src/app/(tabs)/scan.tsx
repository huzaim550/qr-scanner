import { CameraView, useCameraPermissions } from 'expo-camera';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Scan() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedValue, setScannedValue] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setIsCameraActive(true);
      return () => setIsCameraActive(false);
    }, []),
  );

  if (!permission) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#f94343" />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.permissionScreen}>
        <Text style={styles.permissionTitle}>Camera access needed</Text>
        <Text style={styles.permissionText}>
          Allow camera access to scan QR codes.
        </Text>
        <TouchableOpacity style={styles.primaryButton} onPress={requestPermission}>
          <Text style={styles.primaryButtonText}>Allow Camera</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      {isCameraActive && !scannedValue && (
        <CameraView
          style={StyleSheet.absoluteFill}
          facing="back"
          barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
          onBarcodeScanned={({ data }) => setScannedValue(data)}
        />
      )}

      {!scannedValue && <View pointerEvents="none" style={styles.overlay} />}

      <SafeAreaView style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Scan QR Code</Text>
          <Text style={styles.subtitle}>Place a QR code inside the frame</Text>
        </View>

        <View style={styles.scannerArea}>
          <View style={styles.frame} />
        </View>

        {scannedValue ? (
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>Scanned result</Text>
            <Text selectable style={styles.resultValue}>{scannedValue}</Text>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => setScannedValue(null)}>
              <Text style={styles.primaryButtonText}>Scan Another Code</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <Text style={styles.tip}>The scan happens automatically</Text>
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  permissionScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  permissionTitle: { fontSize: 24, fontWeight: '700', color: '#111827' },
  permissionText: {
    marginTop: 10,
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 23,
    color: '#4b5563',
  },
  overlay: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(255, 255, 255, 0.12)' },
  content: { flex: 1, paddingHorizontal: 24 },
  header: {
    marginTop: 18,
    alignItems: 'center',
    borderRadius: 18,
    paddingVertical: 14,
    backgroundColor: '#fff',
  },
  title: { fontSize: 25, fontWeight: '700', color: '#111827' },
  subtitle: { marginTop: 5, fontSize: 14, color: '#64748B' },
  scannerArea: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  frame: {
    width: 250,
    height: 250,
    borderWidth: 3,
    borderColor: '#f94343',
    borderRadius: 24,
    backgroundColor: 'transparent',
  },
  tip: {
    marginBottom: 32,
    borderRadius: 14,
    paddingVertical: 14,
    color: '#475569',
    textAlign: 'center',
    fontSize: 15,
    backgroundColor: '#fff',
  },
  resultCard: {
    marginBottom: 32,
    borderRadius: 18,
    padding: 20,
    backgroundColor: '#fff',
  },
  resultLabel: { fontSize: 13, fontWeight: '700', color: '#6b7280', textTransform: 'uppercase' },
  resultValue: { marginTop: 8, fontSize: 16, lineHeight: 23, color: '#111827' },
  primaryButton: {
    marginTop: 20,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    backgroundColor: '#f94343',
  },
  primaryButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
