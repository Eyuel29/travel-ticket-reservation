
import React, { useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { TICKETS } from '../../constants/mockData';
import Button from '../../components/Button';
import { MaterialIcons } from '@expo/vector-icons';

export default function TicketDetailsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'TicketDetails'>>();
  const { ticketId } = route.params;
  
  const [ticket] = useState(TICKETS.find(t => t.id === ticketId) || TICKETS[0]);

  const handleAction = () => {
    if (ticket.status === 'INACTIVE') {
      alert('Ticket Activated!');
    } else if (ticket.status === 'ACTIVE') {
      navigation.navigate('SelectDate', { ticketId: ticket.id });
    } else if (ticket.status === 'RESERVED' || ticket.status === 'VERIFIED') {
      navigation.navigate('QRCode', { ticketId: ticket.id });
    }
  };

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <View className="flex-row items-center p-4 pt-12 bg-white dark:bg-background-dark border-b border-slate-200 dark:border-slate-800">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white">Your Ticket</Text>
        <View className="w-6" />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View className="items-center mb-6">
          <Text className="text-2xl font-bold text-center text-slate-900 dark:text-white">{ticket.eventName}</Text>
          <Text className="text-slate-500 dark:text-slate-400 text-base mt-1">{ticket.type}</Text>
        </View>

        {/* QR Card */}
        <TouchableOpacity 
            onPress={handleAction}
            disabled={ticket.status === 'INACTIVE' || ticket.status === 'ACTIVE'}
            className="bg-white dark:bg-slate-800 rounded-xl p-6 items-center shadow-sm mb-6"
        >
          {ticket.status === 'RESERVED' || ticket.status === 'VERIFIED' ? (
            <>
              <Image 
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmGhrtgNZLlTbj7Dbgv5N9OszNvJqaxBDIMiTPOvdV7srfIQQHXimuvhY0z5BQ5d7kzhNWM5hqPZQ1lxS1ItmbX98GCMYmOY22e2dAhjDu_WJMCrohEEamQrBOhIhstLURA-gMAwNS5cHKuMisxFA_PEiDjo9kZZDht2qtSK6P_pt6GwpOobasqidb7bmolIbyzuUgwt_keYAKk5P-wc4_pHy1Yhh_qcT3kB7BGFELWc0xSLwaEkkjOACfH2cqD7Dsw24-Q2Uf1KE' }}
                className="w-48 h-48 mb-4"
              />
              <Text className="text-slate-500 text-xs uppercase font-bold tracking-widest mb-1">Ticket Code</Text>
              <Text className="text-xl font-mono font-bold text-slate-900 dark:text-white">{ticket.code}</Text>
              <Text className="text-primary text-sm mt-4 text-center font-bold">Tap to view full screen</Text>
            </>
          ) : (
            <View className="h-48 w-full items-center justify-center bg-slate-100 dark:bg-slate-900 rounded-lg mb-4">
              <MaterialIcons name="lock-clock" size={48} color="#94a3b8" />
              <Text className="text-slate-500 mt-2 text-center px-4">
                {ticket.status === 'INACTIVE' ? 'Activate ticket to reveal QR' : 'Reserve a time slot to generate QR'}
              </Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Status Info */}
        <View className="bg-slate-100 dark:bg-slate-800 rounded-xl p-4 mb-6">
          <View className="flex-row justify-between py-2 border-b border-slate-200 dark:border-slate-700">
            <Text className="text-slate-500 dark:text-slate-400">Status</Text>
            <Text className={`font-bold ${ticket.status === 'ACTIVE' ? 'text-success' : 'text-slate-900 dark:text-white'}`}>
              {ticket.status}
            </Text>
          </View>
          {ticket.reservation && (
            <>
              <View className="flex-row justify-between py-2 border-b border-slate-200 dark:border-slate-700">
                <Text className="text-slate-500 dark:text-slate-400">Date</Text>
                <Text className="font-bold text-slate-900 dark:text-white">{ticket.reservation.date}</Text>
              </View>
              <View className="flex-row justify-between py-2">
                <Text className="text-slate-500 dark:text-slate-400">Time</Text>
                <Text className="font-bold text-slate-900 dark:text-white">{ticket.reservation.timeSlot}</Text>
              </View>
            </>
          )}
        </View>
      </ScrollView>

      {/* Bottom Action */}
      <View className="p-4 bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800">
        {ticket.status === 'INACTIVE' && (
          <Button title="Activate Ticket" onPress={handleAction} />
        )}
        {ticket.status === 'ACTIVE' && (
          <Button title="Reserve Time Slot" onPress={handleAction} />
        )}
        {(ticket.status === 'RESERVED' || ticket.status === 'VERIFIED') && (
          <Button title="View QR Code" onPress={handleAction} variant="primary" icon="qr-code" />
        )}
      </View>
    </View>
  );
}
