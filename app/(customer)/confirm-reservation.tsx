import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { MaterialIcons } from '@expo/vector-icons';
import Button from '../../components/Button';
import { TICKETS, TIME_SLOTS } from '../../constants/mockData';

export default function ConfirmReservationScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'ConfirmReservation'>>();
  const { ticketId, date, timeSlotId } = route.params;

  const ticket = TICKETS.find(t => t.id === ticketId);
  const timeSlot = TIME_SLOTS.find(t => t.id === timeSlotId);

  const handleConfirm = () => {
    // Call API to create reservation
    navigation.reset({
        index: 0,
        routes: [{ name: 'CustomerTabs' }, { name: 'ReservationSuccess', params: { reservationId: 'res-123' } }],
    });
  };

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="p-4 pt-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex-row items-center">
         <MaterialIcons name="arrow-back" size={24} color="#1e293b" onPress={() => navigation.goBack()} />
         <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white">Confirm Reservation</Text>
         <View className="w-6" />
      </View>

      <ScrollView className="flex-1 p-4">
        <View className="bg-white dark:bg-slate-800 rounded-xl p-5 mb-4 shadow-sm">
            <Text className="text-lg font-bold text-slate-900 dark:text-white mb-4">Event Details</Text>
            
            <View className="flex-row items-center gap-4 mb-4">
                <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center">
                    <MaterialIcons name="confirmation-number" size={20} color="#137fec" />
                </View>
                <View>
                    <Text className="text-slate-500 dark:text-slate-400 text-sm">Ticket Code</Text>
                    <Text className="text-slate-900 dark:text-white font-bold">{ticket?.code}</Text>
                </View>
            </View>

            <View className="h-[1px] bg-slate-100 dark:bg-slate-700 my-2" />

            <View className="flex-row items-center gap-4 mb-4 mt-2">
                <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center">
                    <MaterialIcons name="calendar-today" size={20} color="#137fec" />
                </View>
                <View>
                    <Text className="text-slate-500 dark:text-slate-400 text-sm">Date</Text>
                    <Text className="text-slate-900 dark:text-white font-bold">{date}</Text>
                </View>
            </View>

            <View className="h-[1px] bg-slate-100 dark:bg-slate-700 my-2" />

            <View className="flex-row items-center gap-4 mt-2">
                <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center">
                    <MaterialIcons name="schedule" size={20} color="#137fec" />
                </View>
                <View>
                    <Text className="text-slate-500 dark:text-slate-400 text-sm">Time</Text>
                    <Text className="text-slate-900 dark:text-white font-bold">{timeSlot?.time}</Text>
                </View>
            </View>
        </View>

        <View className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm">
            <Text className="text-lg font-bold text-slate-900 dark:text-white mb-4">Your Information</Text>
            <View className="flex-row items-center gap-4">
                <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center">
                    <MaterialIcons name="person" size={20} color="#137fec" />
                </View>
                <View>
                    <Text className="text-slate-500 dark:text-slate-400 text-sm">Full Name</Text>
                    <Text className="text-slate-900 dark:text-white font-bold">Alex Doe</Text>
                </View>
            </View>
        </View>
      </ScrollView>

      <View className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <Button title="Confirm Reservation" onPress={handleConfirm} />
      </View>
    </View>
  );
}