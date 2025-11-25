import React from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useTicketData } from '@/context/TicketContext';

const { width } = Dimensions.get('window');
const SCAN_FRAME_SIZE = width * 0.7;

export default function ScannerScreen() {
  const router = useRouter();
  const { validateTicket } = useTicketData();
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View className="flex-1 items-center justify-center p-4 bg-background-dark">
        <Text className="text-white text-center mb-4">Camera permission is required to scan tickets.</Text>
        <TouchableOpacity onPress={requestPermission} className="bg-primary px-6 py-3 rounded-lg">
          <Text className="text-white font-bold">Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    const result = validateTicket(data);
    router.replace({
      pathname: '/(operator)/validation-result',
      params: {
        status: result.status,
        message: result.message,
        ticketCode: data,
        ticketName: result.ticket?.holderName || 'Unknown'
      }
    });
  };

  // Demo simulation
  const simulateScan = (code: string) => {
    handleBarCodeScanned({ data: code });
  };

  return (
    <View className="flex-1 bg-black">
      <CameraView 
        style={{ flex: 1 }} 
        facing="back"
        onBarcodeScanned={handleBarCodeScanned}
        barcodeScannerSettings={{
            barcodeTypes: ["qr"],
        }}
      >
        <View className="flex-1 bg-black/50">
          <View className="p-4 pt-12 flex-row justify-between items-center">
            <TouchableOpacity 
                onPress={() => router.back()}
                className="w-10 h-10 rounded-full bg-black/40 items-center justify-center"
            >
              <MaterialIcons name="close" size={24} color="white" />
            </TouchableOpacity>
            <Text className="text-white font-bold text-lg">Scanner</Text>
            <View className="w-10" />
          </View>

          <View className="flex-1 items-center justify-center">
            <View 
              style={{ width: SCAN_FRAME_SIZE, height: SCAN_FRAME_SIZE }} 
              className="border-2 border-primary rounded-3xl bg-transparent"
            >
                <View className="absolute top-0 left-0 w-8 h-8 border-l-4 border-t-4 border-primary rounded-tl-xl" />
                <View className="absolute top-0 right-0 w-8 h-8 border-r-4 border-t-4 border-primary rounded-tr-xl" />
                <View className="absolute bottom-0 left-0 w-8 h-8 border-l-4 border-b-4 border-primary rounded-bl-xl" />
                <View className="absolute bottom-0 right-0 w-8 h-8 border-r-4 border-b-4 border-primary rounded-br-xl" />
            </View>
            <Text className="text-white mt-4 bg-black/60 px-4 py-1 rounded-full">Align QR code within frame</Text>
          </View>

          <View className="pb-12 px-6 gap-4">
            {/* Simulation Buttons for Development */}
            <View className="flex-row gap-2 justify-center opacity-50">
                <TouchableOpacity onPress={() => simulateScan('A1B2-C3D4-E5F6')} className="bg-white/20 px-3 py-2 rounded"><Text className="text-white text-xs font-bold">Sim Valid</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => simulateScan('OLD-123-XYZ')} className="bg-white/20 px-3 py-2 rounded"><Text className="text-white text-xs font-bold">Sim Used</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => simulateScan('INVALID')} className="bg-white/20 px-3 py-2 rounded"><Text className="text-white text-xs font-bold">Sim Bad</Text></TouchableOpacity>
            </View>
            
            <View className="flex-row gap-4">
              <TouchableOpacity className="flex-1 h-14 bg-white/20 rounded-xl flex-row items-center justify-center gap-2">
                <MaterialIcons name="flashlight-on" size={24} color="white" />
                <Text className="text-white font-bold text-base">Flashlight</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={() => router.push('/(operator)/manual-entry')}
                className="flex-1 h-14 bg-white/20 rounded-xl flex-row items-center justify-center gap-2"
              >
                <MaterialIcons name="keyboard" size={24} color="white" />
                <Text className="text-white font-bold text-base">Manual</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </CameraView>
    </View>
  );
}