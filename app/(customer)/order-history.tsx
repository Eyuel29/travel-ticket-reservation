import React from 'react';
import { View, Text, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, Order } from '../../types';
import { ORDERS } from '../../constants/mockData';
import { MaterialIcons } from '@expo/vector-icons';

export default function OrderHistoryScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="p-4 pt-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex-row items-center">
         <TouchableOpacity onPress={() => navigation.goBack()}><MaterialIcons name="arrow-back" size={24} color="#1e293b" /></TouchableOpacity>
         <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white">Order History</Text>
         <View className="w-6" />
      </View>

      <View className="p-4">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
            {['All', 'Paid', 'Pending', 'Cancelled'].map((filter, i) => (
                <TouchableOpacity key={i} className={`px-4 py-2 rounded-full mr-2 ${i === 0 ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-800'}`}>
                    <Text className={i === 0 ? 'text-white font-bold' : 'text-slate-700 dark:text-slate-300'}>{filter}</Text>
                </TouchableOpacity>
            ))}
        </ScrollView>

        <FlatList<Order>
            data={ORDERS}
            keyExtractor={item => item.id}
            ItemSeparatorComponent={() => <View style={{height: 12}} />}
            renderItem={({ item }) => (
                <TouchableOpacity 
                    onPress={() => navigation.navigate('OrderDetails', { orderId: item.id })}
                    className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700"
                >
                    <View className="flex-row justify-between mb-2">
                        <Text className="font-medium text-slate-900 dark:text-white">Order #{item.id}</Text>
                        <Text className="text-xs text-slate-500">{item.date}</Text>
                    </View>
                    <Text className="text-slate-800 dark:text-slate-200 font-bold text-lg mb-1">{item.eventName}</Text>
                    <Text className="text-slate-500 dark:text-slate-400 text-sm mb-3">Total: ${item.total.toFixed(2)}</Text>
                    
                    <View className="self-start px-2 py-1 rounded bg-slate-100 dark:bg-slate-700">
                        <Text className={`text-xs font-bold ${
                            item.status === 'Paid' ? 'text-green-600' : item.status === 'Pending' ? 'text-orange-500' : 'text-red-500'
                        }`}>{item.status}</Text>
                    </View>
                </TouchableOpacity>
            )}
        />
      </View>
    </View>
  );
}