
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { ORDERS } from '../../constants/mockData';
import { MaterialIcons } from '@expo/vector-icons';
import Button from '../../components/Button';

export default function OrderDetailsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'OrderDetails'>>();
  const { orderId } = route.params;
  const order = ORDERS.find(o => o.id === orderId) || ORDERS[0];

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="p-4 pt-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex-row items-center">
         <TouchableOpacity onPress={() => navigation.goBack()}><MaterialIcons name="arrow-back" size={24} color="#1e293b" /></TouchableOpacity>
         <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white">Order Details</Text>
         <View className="w-6" />
      </View>

      <ScrollView className="flex-1 p-4">
        {/* Header Card */}
        <View className="bg-white dark:bg-slate-800 p-4 rounded-xl mb-4 flex-row justify-between items-center">
            <View className="flex-row items-center gap-4">
                <View className="w-10 h-10 bg-primary/10 rounded-lg items-center justify-center">
                    <MaterialIcons name="receipt" size={24} color="#137fec" />
                </View>
                <View>
                    <Text className="font-bold text-slate-900 dark:text-white">Order #{order.id}</Text>
                    <Text className="text-xs text-slate-500">Tap to copy</Text>
                </View>
            </View>
            <View className="px-3 py-1 bg-green-100 dark:bg-green-900/30 rounded-full">
                <Text className="text-green-700 dark:text-green-400 text-xs font-bold">{order.status}</Text>
            </View>
        </View>

        {/* Info Grid */}
        <View className="bg-white dark:bg-slate-800 p-4 rounded-xl mb-4">
            <View className="flex-row justify-between py-2 border-b border-slate-100 dark:border-slate-700">
                <Text className="text-slate-500">Order Date</Text>
                <Text className="text-slate-900 dark:text-white">{order.date}</Text>
            </View>
            <View className="flex-row justify-between py-2 border-b border-slate-100 dark:border-slate-700">
                <Text className="text-slate-500">Payment Method</Text>
                <Text className="text-slate-900 dark:text-white">Visa ending in 1234</Text>
            </View>
            <View className="flex-row justify-between py-2">
                <Text className="text-slate-500">Transaction ID</Text>
                <Text className="text-slate-900 dark:text-white">xyz-789</Text>
            </View>
        </View>

        {/* Items */}
        <View className="bg-white dark:bg-slate-800 rounded-xl mb-4 overflow-hidden">
            {order.items.map((item, i) => (
                <View key={i} className="p-4 border-b border-slate-100 dark:border-slate-700 flex-row justify-between items-center">
                    <View>
                        <Text className="font-bold text-slate-900 dark:text-white">{item.name}</Text>
                        <Text className="text-xs text-slate-500">{item.quantity} x ${item.price}</Text>
                    </View>
                    <Text className="font-bold text-slate-900 dark:text-white">${(item.quantity * item.price).toFixed(2)}</Text>
                </View>
            ))}
            <View className="p-4 flex-row justify-between items-center bg-slate-50 dark:bg-slate-700/30">
                <Text className="font-bold text-slate-900 dark:text-white">Total</Text>
                <Text className="font-bold text-xl text-primary">${order.total.toFixed(2)}</Text>
            </View>
        </View>
      </ScrollView>

      <View className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <Button title="Download Receipt" onPress={() => {}} />
        <View className="flex-row justify-center gap-6 mt-4">
            <Text className="text-primary font-medium">Contact Support</Text>
            <Text className="text-primary font-medium">Reorder</Text>
        </View>
      </View>
    </View>
  );
}
