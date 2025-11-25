import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, TimeSlot } from '../../types';
import { MaterialIcons } from '@expo/vector-icons';
import Button from '../../components/Button';
import { TIME_SLOTS } from '../../constants/mockData';

export default function SelectTimeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'SelectTime'>>();
  const { ticketId, date } = route.params;
  
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedSlot) {
      navigation.navigate('ReservationContactInfo', { ticketId, date, timeSlotId: selectedSlot });
    }
  };

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-row items-center p-4 pt-12 border-b border-slate-200 dark:border-slate-800">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white">Select a Time</Text>
        <View className="w-6" />
      </View>

      <Text className="text-2xl font-bold text-slate-900 dark:text-white px-4 mt-4 mb-2">
        {new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
      </Text>

      <FlatList<TimeSlot>
        data={TIME_SLOTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => {
          const isSelected = selectedSlot === item.id;
          const isFull = item.status === 'FULL';
          
          return (
            <TouchableOpacity
              disabled={isFull}
              onPress={() => setSelectedSlot(item.id)}
              className={`p-4 rounded-xl border mb-3 flex-row items-center justify-between ${
                isSelected 
                  ? 'border-primary bg-primary/10' 
                  : isFull 
                    ? 'border-slate-200 bg-slate-100 opacity-60' 
                    : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800'
              }`}
            >
              <View>
                <Text className={`font-bold text-base ${isSelected ? 'text-primary' : 'text-slate-900 dark:text-white'}`}>{item.time}</Text>
                <View className="flex-row items-center gap-2 mt-1">
                  <View className={`px-2 py-0.5 rounded-full ${
                    item.status === 'AVAILABLE' ? 'bg-success/20' : item.status === 'LIMITED' ? 'bg-warning/20' : 'bg-slate-300'
                  }`}>
                    <Text className={`text-xs font-bold ${
                      item.status === 'AVAILABLE' ? 'text-success' : item.status === 'LIMITED' ? 'text-warning' : 'text-slate-600'
                    }`}>{item.status}</Text>
                  </View>
                  <Text className="text-slate-500 text-xs">{item.booked}/{item.capacity} booked</Text>
                </View>
              </View>
              <View className={`w-5 h-5 rounded-full border-2 items-center justify-center ${
                isSelected ? 'border-primary' : 'border-slate-300'
              }`}>
                {isSelected && <View className="w-2.5 h-2.5 rounded-full bg-primary" />}
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <View className="p-4 bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800">
        <Button title="Continue" onPress={handleContinue} disabled={!selectedSlot} />
      </View>
    </View>
  );
}