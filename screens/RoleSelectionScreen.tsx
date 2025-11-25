
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { MaterialIcons } from '@expo/vector-icons';

export default function RoleSelectionScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark p-4 items-center justify-center">
      <View className="w-full max-w-md items-center">
        <View className="flex-row items-center gap-2 mb-8">
          <MaterialIcons name="confirmation-number" size={32} color="#137fec" />
          <Text className="text-xl font-bold text-slate-900 dark:text-white">TicketApp</Text>
        </View>
        
        <Text className="text-3xl font-bold text-slate-900 dark:text-white mb-2 text-center">Welcome!</Text>
        <Text className="text-slate-600 dark:text-slate-400 text-base text-center mb-8">How will you be using our app today?</Text>

        <View className="w-full gap-4">
          <TouchableOpacity 
            onPress={() => navigation.navigate('AuthSelection')}
            className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 items-center"
          >
            <MaterialIcons name="local-activity" size={40} color="#137fec" />
            <Text className="text-lg font-bold text-slate-900 dark:text-white mt-2">I'm a Customer</Text>
            <Text className="text-slate-500 dark:text-slate-400 text-sm mt-1">Buy and manage tickets</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => navigation.navigate('Login', { role: 'operator' })}
            className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 items-center"
          >
            <MaterialIcons name="qr-code-scanner" size={40} color="#137fec" />
            <Text className="text-lg font-bold text-slate-900 dark:text-white mt-2">I'm an Operator</Text>
            <Text className="text-slate-500 dark:text-slate-400 text-sm mt-1">Validate tickets</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
