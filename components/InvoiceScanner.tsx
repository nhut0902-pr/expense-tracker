import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity, Modal } from 'react-native';
import { CameraView, Camera } from 'expo-camera';
import { useLanguage } from '@/contexts/LanguageContext';

interface InvoiceScannerProps {
  onScanComplete: (title: string, amount: number, description: string) => void;
  onCancel: () => void;
}

export default function InvoiceScanner({ onScanComplete, onCancel }: InvoiceScannerProps) {
  const { t } = useLanguage();
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanning, setScanning] = useState(true);

  React.useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    setScanning(false);
    
    // Simulate OCR processing - in a real app, you would use a service like Google Vision API
    // For now, we'll parse a simple format: "TITLE|AMOUNT|DESCRIPTION"
    try {
      const parts = data.split('|');
      if (parts.length >= 2) {
        const title = parts[0] || "Chi tiêu đã quét";
        const amount = parseFloat(parts[1]) || 0;
        const description = parts.slice(2).join(' ') || '';
        
        onScanComplete(title, amount, description);
      } else {
        // If data format is not recognized, use the entire data as title
        onScanComplete(data, 0, '');
      }
    } catch (error) {
      Alert.alert("Lỗi", "Không thể xử lý hóa đơn");
      onCancel();
    }
  };

  if (hasPermission === null) {
    return <Text>Đang yêu cầu quyền truy cập camera</Text>;
  }

  if (hasPermission === false) {
    return <Text>Không có quyền truy cập camera</Text>;
  }

  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={true}
      onRequestClose={onCancel}
    >
      <View style={styles.container}>
        {scanning ? (
          <>
            <CameraView
              style={styles.camera}
              facing="back"
              onBarcodeScanned={handleBarCodeScanned}
              barcodeScannerSettings={{
                barcodeTypes: ["qr", "ean13"],
              }}
            >
              <View style={styles.overlay}>
                <Text style={styles.instructionText}>Đặt mã QR hóa đơn trong khung để quét</Text>
                <View style={styles.scannerFrame} />
              </View>
            </CameraView>
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
                <Text style={styles.buttonText}>{t('cancel')}</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <View style={styles.processingContainer}>
            <Text style={styles.processingText}>Đang xử lý hóa đơn...</Text>
          </View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  instructionText: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  scannerFrame: {
    width: 250,
    height: 250,
    borderWidth: 2,
    borderColor: 'white',
    borderRadius: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 20,
  },
  cancelButton: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  processingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black',
  },
  processingText: {
    fontSize: 18,
    color: 'white',
  },
});