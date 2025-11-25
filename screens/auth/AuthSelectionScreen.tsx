
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import Button from '../../components/Button';
import { MaterialIcons } from '@expo/vector-icons';

export default function AuthSelectionScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark p-4">
      <TouchableOpacity onPress={() => navigation.goBack()} className="mt-12 mb-8 w-10 h-10 justify-center">
        <MaterialIcons name="arrow-back" size={24} color="#64748b" />
      </TouchableOpacity>

      <View className="flex-1 items-center justify-center pb-20">
        <View className="w-20 h-20 bg-primary rounded-2xl items-center justify-center mb-8">
          <MaterialIcons name="confirmation-number" size={40} color="white" />
        </View>
        
        <Text className="text-3xl font-bold text-slate-900 dark:text-white mb-2 text-center">Let's get you signed in</Text>
        <Text className="text-slate-600 dark:text-slate-400 text-base text-center mb-12">Access your tickets and reservations</Text>

        <View className="w-full gap-4">
          <TouchableOpacity 
            onPress={() => navigation.navigate('PhoneBinding')}
            className="h-14 bg-[#07c160] rounded-xl flex-row items-center justify-center gap-3"
          >
            <MaterialIcons name="chat" size={24} color="white" />
            <Text className="text-white font-bold text-base">Login with WeChat</Text>
          </TouchableOpacity>

          <Button 
            title="Continue with Email" 
            onPress={() => navigation.navigate('Login', { role: 'customer' })} 
            variant="secondary"
            icon="email"
          />
        </View>
        
        <Text className="text-slate-400 text-xs text-center mt-8">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </Text>
      </View>
    </View>
  );
}
