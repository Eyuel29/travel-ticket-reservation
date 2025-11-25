import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, Ticket } from '../../../types';
import { TICKETS } from '../../../constants/mockData';

export default function MyTicketsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="p-4 pt-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <Text className="text-center text-lg font-bold text-slate-900 dark:text-white">My Tickets</Text>
      </View>

      <View className="flex-row p-4 gap-2">
        <TouchableOpacity className="bg-primary px-4 py-2 rounded-full"><Text className="text-white font-bold">All</Text></TouchableOpacity>
        <TouchableOpacity className="bg-slate-200 dark:bg-slate-800 px-4 py-2 rounded-full"><Text className="text-slate-700 dark:text-slate-300">Active</Text></TouchableOpacity>
        <TouchableOpacity className="bg-slate-200 dark:bg-slate-800 px-4 py-2 rounded-full"><Text className="text-slate-700 dark:text-slate-300">Reserved</Text></TouchableOpacity>
      </View>

      <FlatList<Ticket>
        data={TICKETS}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 16 }}
        ItemSeparatorComponent={() => <View style={{height: 16}} />}
        renderItem={({ item }) => (
          <View className="bg-white dark:bg-slate-800 p-4 rounded-xl flex-row gap-4 shadow-sm">
            <Image source={{ uri: item.eventImage }} className="w-20 h-20 rounded-lg bg-slate-300" />
            <View className="flex-1 justify-between">
                <View>
                    <Text className={`text-xs font-bold mb-1 ${
                        item.status === 'ACTIVE' ? 'text-success' : item.status === 'RESERVED' ? 'text-warning' : 'text-slate-500'
                    }`}>{item.status}</Text>
                    <Text className="text-base font-bold text-slate-900 dark:text-white" numberOfLines={1}>{item.eventName}</Text>
                    <Text className="text-slate-500 dark:text-slate-400 text-xs">{item.type}</Text>
                </View>
                
                <TouchableOpacity 
                    onPress={() => navigation.navigate('TicketDetails', { ticketId: item.id })}
                    className={`py-2 px-4 rounded-lg items-center ${item.status === 'ACTIVE' ? 'bg-primary' : 'bg-slate-100 dark:bg-slate-700'}`}
                >
                    <Text className={`text-xs font-bold ${item.status === 'ACTIVE' ? 'text-white' : 'text-slate-700 dark:text-white'}`}>
                        {item.status === 'ACTIVE' ? 'Reserve Time Slot' : 'View Details'}
                    </Text>
                </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}