
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { EVENTS } from '../../constants/mockData';
import { MaterialIcons } from '@expo/vector-icons';

export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <View className="px-4 pt-12 pb-4 bg-white/80 dark:bg-background-dark/80 border-b border-slate-200 dark:border-slate-800">
        <View className="flex-row items-center justify-between mb-4">
          <Image 
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjpNUWHIB0yzWHDTNMNyVjcmj2hzkJS2dV8072Rbdg_C6MuQVmKzyoTielZUlITT8xwZWdkE8_vVfTRY-L3ZHP0FGWGmS3gtPN4LQI2OsPd9aHDHnB3CtAvIa6d_ZfFT5Y-jQ_VTUUdcDgm6lYXv-r89kNwLr7EaRwBILr24fZqtW73PBRQkpncA-BIu-7kjbV1h6PrWgJyh1oOTTgipMmMKel9cXHbAs__87uADzE4RIM2HRNNt8hY9K9kEHkMWnjKTO4Pk3kMoc' }}
            className="w-10 h-10 rounded-full bg-slate-200"
          />
          <Text className="text-xl font-bold text-slate-900 dark:text-white">Discover</Text>
          <TouchableOpacity className="w-10 h-10 items-center justify-center">
            <MaterialIcons name="shopping-cart" size={24} color="#64748b" />
          </TouchableOpacity>
        </View>
        
        {/* Search Bar */}
        <TouchableOpacity 
            onPress={() => navigation.navigate('Search')}
            className="flex-row items-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl h-12 px-3"
        >
          <MaterialIcons name="search" size={24} color="#94a3b8" />
          <Text className="flex-1 ml-2 text-base text-slate-400">Search events...</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        {/* Filter Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
          {['Music', 'Sports', 'Comedy', 'Arts'].map((cat, i) => (
            <TouchableOpacity key={i} className={`px-4 py-2 rounded-lg mr-2 ${i === 0 ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-800'}`}>
              <Text className={`${i === 0 ? 'text-white' : 'text-slate-700 dark:text-slate-300'} font-medium`}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Events Grid */}
        <View className="flex-row flex-wrap justify-between">
          {EVENTS.map((event) => (
            <TouchableOpacity 
              key={event.id} 
              onPress={() => navigation.navigate('EventDetails', { eventId: event.id })}
              className="w-[48%] mb-4 bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm"
            >
              <Image source={{ uri: event.image }} className="w-full h-40 bg-slate-300" />
              <View className="p-3">
                <Text className="text-slate-900 dark:text-white font-bold text-base mb-1" numberOfLines={1}>{event.title}</Text>
                <Text className="text-slate-500 dark:text-slate-400 text-xs mb-1">{event.date}</Text>
                <Text className="text-primary font-semibold text-sm">From ${event.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
