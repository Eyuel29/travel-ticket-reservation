
import React from 'react';
import { View, Text, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import Button from '../components/Button';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark p-4 justify-between">
      <View className="flex-1 items-center justify-center">
        <Image 
          source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBK9mayOt2yWatN1boXfA-7vHuIiCeIqZlP5G6Tn6dIyJxGZInTMt7WdV20inb0z6JF7QHzs1zb6crwm2w9MJDe_H6SOVLlozjt745T__MEV9JNTYLwMA9g2S6lxburAJlO0r7eEt1n3L-7s0HagfyGSh0Nf5toAKXCX2yutroM2j50bPhrzOHqqA5RVMIhgXsYVPpUdgjl36DkZy1x1hiTzE_Dply97fcG7wZBp5bJEqRVcwYwo7Gkrh1QXiJwjUZ_WcVEOAflXVc' }}
          className="w-72 h-72 mb-8"
          resizeMode="contain"
        />
        <Text className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-4">Discover & Explore</Text>
        <Text className="text-slate-600 dark:text-slate-400 text-center text-base px-8">
          Easily find and purchase tickets for your favorite attractions and events.
        </Text>
        
        <View className="flex-row gap-2 mt-8">
          <View className="w-6 h-2 rounded-full bg-primary" />
          <View className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
          <View className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
        </View>
      </View>

      <View className="w-full mb-8">
        <Button title="Get Started" onPress={() => navigation.replace('RoleSelection')} />
        <TouchableOpacity onPress={() => navigation.replace('RoleSelection')} className="mt-4">
          <Text className="text-slate-500 dark:text-slate-400 text-center font-medium">Skip</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
