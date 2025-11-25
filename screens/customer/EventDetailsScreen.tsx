
import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { EVENTS } from '../../constants/mockData';
import { MaterialIcons } from '@expo/vector-icons';
import Button from '../../components/Button';

export default function EventDetailsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'EventDetails'>>();
  const { eventId } = route.params;
  const event = EVENTS.find(e => e.id === eventId) || EVENTS[0];

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="absolute top-0 left-0 right-0 z-10 flex-row justify-between p-4 pt-12">
        <TouchableOpacity onPress={() => navigation.goBack()} className="w-10 h-10 bg-black/30 rounded-full items-center justify-center">
          <MaterialIcons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity className="w-10 h-10 bg-black/30 rounded-full items-center justify-center">
          <MaterialIcons name="share" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        <Image source={{ uri: event.image }} className="w-full h-72 bg-slate-300" />
        
        <View className="p-4 -mt-6 bg-background-light dark:bg-background-dark rounded-t-3xl">
          <Text className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{event.title}</Text>
          
          <View className="flex-row items-center gap-4 mb-6">
            <View className="flex-row items-center gap-1">
              <MaterialIcons name="star" size={20} color="#FFCA28" />
              <Text className="text-slate-700 dark:text-slate-300 font-bold">4.8</Text>
              <Text className="text-slate-500 text-xs">(120)</Text>
            </View>
            <Text className="text-primary font-bold text-xl">${event.price}</Text>
          </View>

          <View className="h-[1px] bg-slate-200 dark:bg-slate-800 mb-6" />

          <Text className="text-lg font-bold text-slate-900 dark:text-white mb-3">About</Text>
          <Text className="text-slate-600 dark:text-slate-400 leading-6 mb-6">{event.description}</Text>

          <Text className="text-lg font-bold text-slate-900 dark:text-white mb-3">Details</Text>
          <View className="gap-3">
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 bg-primary/10 rounded-lg items-center justify-center"><MaterialIcons name="event" size={20} color="#137fec" /></View>
              <View><Text className="text-slate-500 text-xs">Date</Text><Text className="text-slate-900 dark:text-white font-medium">{event.date}</Text></View>
            </View>
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 bg-primary/10 rounded-lg items-center justify-center"><MaterialIcons name="location-on" size={20} color="#137fec" /></View>
              <View><Text className="text-slate-500 text-xs">Venue</Text><Text className="text-slate-900 dark:text-white font-medium">{event.location}</Text></View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <Button 
          title="Buy Now" 
          onPress={() => navigation.navigate('Checkout', { eventId: event.id, ticketCount: 1 })} 
        />
      </View>
    </View>
  );
}
