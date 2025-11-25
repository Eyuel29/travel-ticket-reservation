import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { MaterialIcons } from '@expo/vector-icons';

export default function ManualEntryScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleValidate = () => {
    setLoading(true);
    // Simulate network delay and validation
    setTimeout(() => {
      setLoading(false);
      const upperCode = code.toUpperCase();
      let status: 'valid' | 'invalid' | 'warning' = 'invalid';
      let message = 'Invalid Ticket Code';
      
      // Mock validation logic
      if (upperCode.startsWith('V') || upperCode === 'A1B2-C3D4-E5F6' || upperCode === 'A1B2-C3D4') {
        status = 'valid';
        message = 'Entry Allowed';
      } else if (upperCode.startsWith('W') || upperCode.startsWith('USED')) {
        status = 'warning';
        message = 'Already Verified';
      } else {
        status = 'invalid';
        message = 'Invalid Ticket';
      }

      navigation.replace('ValidationResult', {
        status,
        message,
        ticketData: { code: upperCode, name: 'Manual Entry User' }
      });
    }, 1000);
  };

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark p-4">
      <View className="flex-row items-center pt-4 pb-4">
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          className="w-10 h-10 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800"
        >
          <MaterialIcons name="close" size={24} color="#64748b" />
        </TouchableOpacity>
        <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white mr-10">
          Manual Entry
        </Text>
      </View>

      <View className="flex-1 pt-8">
        <Text className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Enter Ticket Code
        </Text>
        <Text className="text-slate-600 dark:text-slate-400 text-base mb-8">
          Type the alphanumeric code found below the QR code on the ticket.
        </Text>

        <View className="gap-6">
          <Input
            label="Ticket Code"
            placeholder="e.g. A1B2-C3D4"
            value={code}
            onChangeText={setCode}
            autoCapitalize="characters"
            autoCorrect={false}
            icon="confirmation-number"
          />

          <Button 
            title="Validate Ticket" 
            onPress={handleValidate} 
            disabled={code.length < 3}
            loading={loading}
          />
        </View>
      </View>
    </View>
  );
}