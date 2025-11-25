import React from 'react';
import { View, Text, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { MaterialIcons } from '@expo/vector-icons';
import Button from '../../components/Button';

export default function ReservationSuccessScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark items-center justify-center p-6">
      <View className="w-20 h-20 bg-primary rounded-full items-center justify-center mb-6">
        <MaterialIcons name="check" size={48} color="white" />
      </View>
      
      <Text className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-2">Reservation Confirmed!</Text>
      <Text className="text-slate-500 dark:text-slate-400 text-center mb-8">Your tickets have been sent to your email.</Text>

      <View className="bg-white dark:bg-slate-800 p-6 rounded-2xl w-full max-w-sm items-center shadow-sm mb-8">
        <Image 
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBp2epQbcpzIg-lcuRvRinKwcOPG8jLaKfJDio6sS1HXUa31uqRwhTyt9A83r_QXAepQnmimvnRIaqT_ktz6z61hzzRHKK6tcWH9g7-yzAZI0yOtFVtNTacuqPfETp9S8j-OY2Pj6yh73KKr4LpdKhSDXbDiDW6GrPkl9SjJshgA-bQx_RughVVLbPGj0vePtQ1nhSJojLbt6HzsXbJDqOGDnV_89plYb1Om5ht_FVZdZ9-6njDjzqpfgKgW8qJGY6_paYFGtHRboQ' }}
            className="w-40 h-40 mb-4"
        />
        <Text className="text-xl font-bold text-slate-900 dark:text-white text-center">The Grand Gala</Text>
        <Text className="text-slate-500 text-sm mt-1">Oct 26, 2024 • 8:00 PM</Text>
      </View>

      <View className="w-full gap-4">
        <View className="flex-row gap-4">
            <Button title="Download" onPress={() => {}} variant="secondary" icon="download" className="flex-1" />
            <Button title="Calendar" onPress={() => {}} variant="secondary" icon="calendar-today" className="flex-1" />
        </View>
        <Button title="View My Tickets" onPress={() => navigation.navigate('CustomerTabs')} />
      </View>
    </View>
  );
}