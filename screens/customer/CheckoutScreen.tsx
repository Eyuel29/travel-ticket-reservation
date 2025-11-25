
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { EVENTS } from '../../constants/mockData';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { MaterialIcons } from '@expo/vector-icons';

export default function CheckoutScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'Checkout'>>();
  const { eventId, ticketCount } = route.params;
  const event = EVENTS.find(e => e.id === eventId) || EVENTS[0];
  
  const total = event.price * ticketCount;
  const fee = 5.00;
  const finalTotal = total + fee;

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="p-4 pt-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex-row items-center">
         <MaterialIcons name="arrow-back" size={24} color="#1e293b" onPress={() => navigation.goBack()} />
         <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white">Checkout</Text>
         <View className="w-6" />
      </View>

      <ScrollView className="flex-1 p-4">
        <View className="bg-white dark:bg-slate-800 p-4 rounded-xl mb-4 flex-row gap-4">
            <Image source={{ uri: event.image }} className="w-20 h-20 rounded-lg bg-slate-300" />
            <View className="flex-1">
                <Text className="font-bold text-slate-900 dark:text-white text-base">{event.title}</Text>
                <Text className="text-slate-500 dark:text-slate-400 text-sm mt-1">{event.date}</Text>
                <Text className="text-slate-500 dark:text-slate-400 text-sm">Qty: {ticketCount}</Text>
            </View>
        </View>

        <View className="bg-white dark:bg-slate-800 p-4 rounded-xl mb-4">
            <Text className="font-bold text-slate-900 dark:text-white mb-4">Payment Method</Text>
            <View className="flex-row gap-3">
                <TouchableOpacity className="flex-1 border-2 border-primary bg-primary/5 rounded-lg p-3 items-center">
                    <MaterialIcons name="credit-card" size={24} color="#137fec" />
                    <Text className="text-primary font-bold mt-1">Card</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-1 border border-slate-200 dark:border-slate-700 rounded-lg p-3 items-center">
                    <MaterialIcons name="account-balance-wallet" size={24} color="#94a3b8" />
                    <Text className="text-slate-500 font-medium mt-1">Wallet</Text>
                </TouchableOpacity>
            </View>
            <View className="mt-4 gap-3">
                <Input placeholder="Card Number" icon="credit-card" />
                <View className="flex-row gap-3">
                    <View className="flex-1"><Input placeholder="MM/YY" /></View>
                    <View className="flex-1"><Input placeholder="CVC" /></View>
                </View>
            </View>
        </View>

        <View className="bg-white dark:bg-slate-800 p-4 rounded-xl mb-4">
            <View className="flex-row justify-between mb-2">
                <Text className="text-slate-500">Subtotal</Text>
                <Text className="text-slate-900 dark:text-white">${total.toFixed(2)}</Text>
            </View>
            <View className="flex-row justify-between mb-2">
                <Text className="text-slate-500">Service Fee</Text>
                <Text className="text-slate-900 dark:text-white">${fee.toFixed(2)}</Text>
            </View>
            <View className="h-[1px] bg-slate-100 dark:bg-slate-700 my-2" />
            <View className="flex-row justify-between">
                <Text className="font-bold text-slate-900 dark:text-white">Total</Text>
                <Text className="font-bold text-primary text-lg">${finalTotal.toFixed(2)}</Text>
            </View>
        </View>
      </ScrollView>

      <View className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <Button 
            title={`Pay $${finalTotal.toFixed(2)}`} 
            onPress={() => navigation.navigate('OrderConfirmation', { orderId: 'ORD-123' })} 
            icon="lock"
        />
      </View>
    </View>
  );
}
