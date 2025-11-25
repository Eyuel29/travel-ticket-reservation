import React from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { MaterialIcons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';

const { width } = Dimensions.get('window');
const SCAN_FRAME_SIZE = width * 0.7;

export default function ScannerScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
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

  // Mock Scanning function since we can't scan real codes
  const simulateScan = (resultType: 'valid' | 'invalid' | 'warning') => {
    navigation.replace('ValidationResult', {
      status: resultType,
      message: resultType === 'valid' ? 'Entry Allowed' : resultType === 'invalid' ? 'Wrong Date' : 'Already Verified',
      ticketData: { code: 'A1B2-C3D4', name: 'Alex Doe' }
    });
  };

  return (
    <View className="flex-1 bg-black">
      <CameraView style={{ flex: 1 }} facing="back">
        <View className="flex-1 bg-black/50">
          <View className="p-4 pt-12 flex-row justify-between items-center">
            <Text className="text-white font-bold text-lg">Scanned: 123 / 500</Text>
            <TouchableOpacity className="w-10 h-10 rounded-full bg-black/40 items-center justify-center">
              <MaterialIcons name="settings" size={24} color="white" />
            </TouchableOpacity>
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
            {/* Simulation Buttons for Demo */}
            <View className="flex-row gap-2 justify-center">
                <TouchableOpacity onPress={() => simulateScan('valid')} className="bg-success px-3 py-2 rounded"><Text className="text-white text-xs font-bold">Valid</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => simulateScan('invalid')} className="bg-error px-3 py-2 rounded"><Text className="text-white text-xs font-bold">Invalid</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => simulateScan('warning')} className="bg-warning px-3 py-2 rounded"><Text className="text-white text-xs font-bold">Warning</Text></TouchableOpacity>
            </View>

            <TouchableOpacity className="w-full h-14 bg-primary rounded-xl flex-row items-center justify-center gap-3">
              <MaterialIcons name="qr-code-scanner" size={24} color="white" />
              <Text className="text-white font-bold text-lg">Scan QR Code</Text>
            </TouchableOpacity>
            
            <View className="flex-row gap-4">
              <TouchableOpacity className="flex-1 h-12 bg-white/20 rounded-xl flex-row items-center justify-center gap-2">
                <MaterialIcons name="flashlight-on" size={20} color="white" />
                <Text className="text-white font-semibold">Flashlight</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={() => navigation.navigate('ManualEntry')}
                className="flex-1 h-12 bg-white/20 rounded-xl flex-row items-center justify-center gap-2"
              >
                <MaterialIcons name="keyboard" size={20} color="white" />
                <Text className="text-white font-semibold">Manual</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </CameraView>
    </View>
  );
}