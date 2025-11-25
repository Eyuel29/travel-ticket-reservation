import React from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { MaterialIcons } from '@expo/vector-icons';
import Button from '../../components/Button';

// Mock calendar generator
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

export default function SelectDateScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'SelectDate'>>();
  const { ticketId } = route.params;
  
  const [selectedDay, setSelectedDay] = React.useState<number | null>(null);

  const handleContinue = () => {
    if (selectedDay) {
      navigation.navigate('SelectTime', { ticketId, date: `2024-10-${selectedDay}` });
    }
  };

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-row items-center p-4 pt-12 border-b border-slate-200 dark:border-slate-800">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white">Select a Date</Text>
        <View className="w-6" />
      </View>

      <View className="p-4 items-center">
        <View className="flex-row justify-between w-full items-center mb-4">
          <MaterialIcons name="chevron-left" size={24} color="#94a3b8" />
          <Text className="text-lg font-bold text-slate-900 dark:text-white">October 2024</Text>
          <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
        </View>

        {/* Days Grid */}
        <View className="flex-row flex-wrap justify-start w-full">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <View key={i} className="w-[14.28%] h-10 items-center justify-center">
              <Text className="text-slate-400 font-bold">{d}</Text>
            </View>
          ))}
          {/* Offset */}
          <View className="w-[14.28%] h-12" /><View className="w-[14.28%] h-12" />
          
          {DAYS.map(day => {
            const isSelected = selectedDay === day;
            const isAvailable = day % 3 !== 0; // Mock availability
            const isLimited = day % 5 === 0;

            return (
              <TouchableOpacity 
                key={day}
                disabled={!isAvailable}
                onPress={() => setSelectedDay(day)}
                className={`w-[14.28%] h-12 items-center justify-center mb-2`}
              >
                <View className={`w-10 h-10 items-center justify-center rounded-full ${isSelected ? 'bg-primary' : ''}`}>
                  <Text className={`${isSelected ? 'text-white' : isAvailable ? 'text-slate-900 dark:text-white' : 'text-slate-300 dark:text-slate-700'} font-medium`}>
                    {day}
                  </Text>
                  {isAvailable && !isSelected && (
                    <View className={`w-1 h-1 rounded-full mt-1 ${isLimited ? 'bg-warning' : 'bg-success'}`} />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View className="flex-1" />
      
      <View className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark">
        <View className="flex-row justify-between mb-4 px-2">
          <View className="flex-row gap-2 items-center"><View className="w-2 h-2 rounded-full bg-success" /><Text className="text-slate-500 text-xs">Available</Text></View>
          <View className="flex-row gap-2 items-center"><View className="w-2 h-2 rounded-full bg-warning" /><Text className="text-slate-500 text-xs">Limited</Text></View>
          <View className="flex-row gap-2 items-center"><View className="w-2 h-2 rounded-full bg-slate-300" /><Text className="text-slate-500 text-xs">Full</Text></View>
        </View>
        <Button title="Continue" onPress={handleContinue} disabled={!selectedDay} />
      </View>
    </View>
  );
}