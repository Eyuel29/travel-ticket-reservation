
import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { TICKETS } from '../../constants/mockData';
import { MaterialIcons } from '@expo/vector-icons';
import Button from '../../components/Button';

export default function QRCodeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'QRCode'>>();
  const { ticketId } = route.params;
  const ticket = TICKETS.find(t => t.id === ticketId);

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="p-4 pt-12 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => navigation.goBack()} className="w-10 h-10 items-center justify-center bg-slate-200 dark:bg-slate-800 rounded-full">
            <MaterialIcons name="close" size={24} color="#64748b" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-slate-900 dark:text-white">Ticket QR</Text>
        <View className="w-10" />
      </View>

      <View className="flex-1 items-center justify-center p-6">
        <View className="bg-white p-8 rounded-3xl shadow-lg items-center w-full max-w-sm">
            <Image 
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmGhrtgNZLlTbj7Dbgv5N9OszNvJqaxBDIMiTPOvdV7srfIQQHXimuvhY0z5BQ5d7kzhNWM5hqPZQ1lxS1ItmbX98GCMYmOY22e2dAhjDu_WJMCrohEEamQrBOhIhstLURA-gMAwNS5cHKuMisxFA_PEiDjo9kZZDht2qtSK6P_pt6GwpOobasqidb7bmolIbyzuUgwt_keYAKk5P-wc4_pHy1Yhh_qcT3kB7BGFELWc0xSLwaEkkjOACfH2cqD7Dsw24-Q2Uf1KE' }}
                className="w-64 h-64"
            />
            <Text className="text-2xl font-mono font-bold mt-6 tracking-widest">{ticket?.code}</Text>
            <Text className="text-slate-400 text-sm mt-2">Scan at entrance</Text>
        </View>

        <View className="mt-8 items-center">
            <Text className="text-slate-500 text-sm mb-1">Refreshes in 01:45</Text>
            <Button title="Refresh QR Code" onPress={() => {}} icon="refresh" className="w-full max-w-xs mb-4" />
            <Button title="Share Ticket" onPress={() => {}} variant="secondary" icon="share" className="w-full max-w-xs" />
        </View>
      </View>
    </View>
  );
}
