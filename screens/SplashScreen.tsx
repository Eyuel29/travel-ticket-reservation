import React, { useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

export default function SplashScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('RoleSelection');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark items-center justify-between p-8">
      <View />
      <View className="items-center gap-6">
        <View className="w-24 h-24 bg-primary rounded-2xl items-center justify-center">
           {/* Placeholder for Logo */}
           <Text className="text-white text-4xl font-bold">T</Text>
        </View>
        <View>
          <Text className="text-slate-900 dark:text-white text-xl font-bold text-center">TicketApp</Text>
          <Text className="text-slate-600 dark:text-slate-400 text-base text-center mt-2">Your Ticket to Everywhere</Text>
        </View>
        <View className="w-full px-4 mt-4">
          <View className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 w-full overflow-hidden">
            <View className="h-full bg-primary w-1/3" />
          </View>
        </View>
      </View>
      <Text className="text-slate-500 text-sm">v1.0.0</Text>
    </View>
  );
}