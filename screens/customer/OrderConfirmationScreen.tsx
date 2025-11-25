
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { MaterialIcons } from '@expo/vector-icons';
import Button from '../../components/Button';

export default function OrderConfirmationScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark items-center justify-center p-6">
      <View className="w-20 h-20 bg-success rounded-full items-center justify-center mb-6">
        <MaterialIcons name="check" size={48} color="white" />
      </View>
      
      <Text className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-2">You're all set!</Text>
      <Text className="text-slate-500 dark:text-slate-400 text-center mb-8">Thank you! Your tickets are confirmed.</Text>

      <View className="bg-white dark:bg-slate-800 p-4 rounded-xl w-full shadow-sm mb-8">
        <View className="flex-row justify-between items-center border-b border-slate-100 dark:border-slate-700 pb-4 mb-4">
            <View className="flex-row items-center gap-3">
                <View className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg items-center justify-center">
                    <MaterialIcons name="receipt" size={20} color="#64748b" />
                </View>
                <View>
                    <Text className="text-slate-500 text-xs">Order Number</Text>
                    <Text className="text-slate-900 dark:text-white font-bold">#ABCD-1234</Text>
                </View>
            </View>
            <MaterialIcons name="content-copy" size={20} color="#137fec" />
        </View>
        <View className="flex-row justify-between items-center">
            <Text className="text-slate-500">Total Amount</Text>
            <Text className="text-slate-900 dark:text-white font-bold text-lg">$54.99</Text>
        </View>
      </View>

      <View className="w-full gap-4">
        <Button title="View My Tickets" onPress={() => navigation.navigate('CustomerTabs')} variant="success" />
        <View className="flex-row justify-center gap-6 mt-2">
            <TouchableOpacity><Text className="text-primary font-medium">Download Receipt</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('CustomerTabs')}><Text className="text-primary font-medium">Continue Shopping</Text></TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
