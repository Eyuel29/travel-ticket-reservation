import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { EVENTS } from '@/constants/mockData';
import { MaterialIcons } from '@expo/vector-icons';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <View className="px-4 pt-14 pb-4 bg-white/80 dark:bg-background-dark/80 border-b border-slate-200 dark:border-slate-800">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Discover</Text>
          <TouchableOpacity 
            onPress={() => router.push('/(customer)/search')}
            className="w-10 h-10 items-center justify-center bg-slate-100 dark:bg-slate-800 rounded-full"
          >
            <MaterialIcons name="search" size={24} color="#64748b" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        {/* Filter Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
          {['Music', 'Sports', 'Comedy', 'Arts'].map((cat, i) => (
            <TouchableOpacity key={i} className={`px-4 py-2 rounded-full mr-2 ${i === 0 ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-800'}`}>
              <Text className={`${i === 0 ? 'text-white' : 'text-slate-700 dark:text-slate-300'} font-medium`}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Events Grid */}
        <View className="flex-row flex-wrap justify-between">
          {EVENTS.map((event) => (
            <TouchableOpacity 
              key={event.id} 
              onPress={() => router.push({ pathname: '/(customer)/event-details', params: { eventId: event.id } })}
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