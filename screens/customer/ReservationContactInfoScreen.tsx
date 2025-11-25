
import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { MaterialIcons } from '@expo/vector-icons';
import Button from '../../components/Button';
import Input from '../../components/Input';

export default function ReservationContactInfoScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'ReservationContactInfo'>>();
  const { ticketId, date, timeSlotId } = route.params;

  const [email, setEmail] = useState('john.doe@example.com');
  const [phone, setPhone] = useState('(123) 456-7890');

  const handleContinue = () => {
    navigation.navigate('ConfirmReservation', { ticketId, date, timeSlotId, contactInfo: { email, phone } });
  };

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="p-4 pt-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex-row items-center">
         <MaterialIcons name="arrow-back" size={24} color="#1e293b" onPress={() => navigation.goBack()} />
         <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white">Contact Info</Text>
         <View className="w-6" />
      </View>

      <View className="p-6">
        <Text className="text-slate-600 dark:text-slate-400 text-base mb-6">
            We'll send your reservation details here.
        </Text>

        <View className="gap-4">
            <Input 
                label="Email Address" 
                value={email} 
                onChangeText={setEmail} 
                keyboardType="email-address"
                icon="email"
            />
            <Input 
                label="Phone Number" 
                value={phone} 
                onChangeText={setPhone} 
                keyboardType="phone-pad"
                icon="phone"
            />
        </View>
      </View>

      <View className="flex-1" />
      
      <View className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <Button title="Continue" onPress={handleContinue} disabled={!email || !phone} />
      </View>
    </View>
  );
}
