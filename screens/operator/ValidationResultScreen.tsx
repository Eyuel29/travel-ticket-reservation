import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { MaterialIcons } from '@expo/vector-icons';

export default function ValidationResultScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'ValidationResult'>>();
  const { status, message } = route.params;

  const bgColor = status === 'valid' ? 'bg-success' : status === 'invalid' ? 'bg-error' : 'bg-warning';
  const icon = status === 'valid' ? 'check-circle' : status === 'invalid' ? 'cancel' : 'warning';
  const title = status === 'valid' ? 'VALID TICKET' : status === 'invalid' ? 'INVALID TICKET' : 'ALREADY VERIFIED';

  return (
    <View className={`flex-1 ${bgColor} items-center justify-between p-6`}>
      <View className="flex-1 items-center justify-center">
        <View className="w-24 h-24 bg-white/20 rounded-full items-center justify-center mb-6">
          <MaterialIcons name={icon} size={64} color="white" />
        </View>
        <Text className="text-white text-4xl font-bold text-center uppercase tracking-widest">{title}</Text>
        <Text className="text-white/90 text-lg mt-2 font-medium">{message}</Text>
        
        {status === 'valid' && (
            <Text className="text-white/80 mt-4">10:30:15 AM</Text>
        )}
      </View>

      <View className="w-full bg-white rounded-2xl p-4 mb-6 shadow-lg">
        <Text className="text-slate-500 text-xs font-bold uppercase mb-4">Ticket Information</Text>
        <InfoRow label="Holder" value="Alex Doe" />
        <InfoRow label="Type" value="General Admission" />
        <InfoRow label="Event" value="Summer Music Fest" />
      </View>

      <View className="w-full gap-3">
        <TouchableOpacity 
          onPress={() => navigation.replace('CustomerTabs')} // In reality navigate back to Scanner
          className="w-full h-14 bg-white rounded-xl items-center justify-center"
        >
          <Text className={`font-bold text-lg ${status === 'valid' ? 'text-success' : status === 'invalid' ? 'text-error' : 'text-warning'}`}>
            Scan Next
          </Text>
        </TouchableOpacity>
        
        {status !== 'valid' && (
             <TouchableOpacity className="w-full h-14 bg-black/20 rounded-xl items-center justify-center border-2 border-white/30">
             <Text className="font-bold text-lg text-white">Allow Re-Entry</Text>
           </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const InfoRow = ({ label, value }: { label: string, value: string }) => (
    <View className="flex-row justify-between py-2 border-b border-slate-100">
        <Text className="text-slate-500">{label}</Text>
        <Text className="text-slate-900 font-bold">{value}</Text>
    </View>
);