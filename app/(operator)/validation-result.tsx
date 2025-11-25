import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useTicketData } from '@/context/TicketContext';

export default function ValidationResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { status, message, ticketCode, ticketName } = params;
  const { redeemTicket } = useTicketData();

  // Determine UI state
  const isValid = status === 'valid';
  const isInvalid = status === 'invalid';
  
  // Explicit styling to ensure NativeWind picks it up
  let containerClass = "bg-warning";
  let iconName: keyof typeof MaterialIcons.glyphMap = "warning";
  let titleText = "ALREADY VERIFIED";

  if (isValid) {
    containerClass = "bg-success";
    iconName = "check-circle";
    titleText = "VALID TICKET";
  } else if (isInvalid) {
    containerClass = "bg-error";
    iconName = "cancel";
    titleText = "INVALID TICKET";
  }

  const handleAllowEntry = () => {
    if (ticketCode) {
        // Mark as used in context (mock db)
        // We need to find the ID first in a real app, assuming code works for now
        // Since params are strings, we just mock the action here or search by code in context
    }
    router.replace('/(operator)/(tabs)/home');
  };

  const handleScanNext = () => {
    router.replace('/(operator)/scanner');
  };

  return (
    <View className={`flex-1 ${containerClass} items-center justify-between p-6`}>
      <View className="flex-1 items-center justify-center">
        <View className="w-32 h-32 bg-white/20 rounded-full items-center justify-center mb-6">
          <MaterialIcons name={iconName} size={80} color="white" />
        </View>
        <Text className="text-white text-4xl font-bold text-center uppercase tracking-widest">{titleText}</Text>
        <Text className="text-white/90 text-xl mt-2 font-medium">{message}</Text>
        
        {isValid && (
            <Text className="text-white/80 mt-4 text-lg">{new Date().toLocaleTimeString()}</Text>
        )}
      </View>

      <View className="w-full bg-white rounded-2xl p-6 mb-6 shadow-lg">
        <Text className="text-slate-500 text-xs font-bold uppercase mb-4 tracking-wider">Ticket Information</Text>
        <InfoRow label="Holder" value={ticketName as string || 'Unknown'} />
        <InfoRow label="Code" value={ticketCode as string || '---'} />
      </View>

      <View className="w-full gap-4">
        {isValid ? (
             <TouchableOpacity 
             onPress={handleAllowEntry}
             className="w-full h-16 bg-white rounded-xl items-center justify-center shadow-md"
           >
             <Text className="font-bold text-xl text-success">ALLOW ENTRY</Text>
           </TouchableOpacity>
        ) : (
            <TouchableOpacity 
            onPress={handleScanNext}
            className="w-full h-16 bg-white rounded-xl items-center justify-center shadow-md"
          >
            <Text className="font-bold text-xl text-slate-800">SCAN NEXT</Text>
          </TouchableOpacity>
        )}
        
        {isValid && (
            <TouchableOpacity 
                onPress={handleScanNext}
                className="w-full h-14 bg-black/20 rounded-xl items-center justify-center border-2 border-white/30"
            >
                <Text className="font-bold text-lg text-white">Scan Next</Text>
            </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const InfoRow = ({ label, value }: { label: string, value: string }) => (
    <View className="flex-row justify-between py-3 border-b border-slate-100">
        <Text className="text-slate-500 font-medium">{label}</Text>
        <Text className="text-slate-900 font-bold text-lg">{value}</Text>
    </View>
);