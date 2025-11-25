
import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { ACTIVITIES } from '../../constants/mockData';
import { MaterialIcons } from '@expo/vector-icons';

export default function ActivityHistoryScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="p-4 pt-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex-row items-center">
         <TouchableOpacity onPress={() => navigation.goBack()}><MaterialIcons name="arrow-back" size={24} color="#1e293b" /></TouchableOpacity>
         <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white">Activity History</Text>
         <View className="w-6" />
      </View>

      <View className="p-4">
        <FlatList
            data={ACTIVITIES}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
                <View className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 mb-3 flex-row items-center gap-4">
                    <View className="w-12 h-12 rounded-full bg-primary/10 items-center justify-center">
                        <MaterialIcons name={item.icon as any} size={24} color="#137fec" />
                    </View>
                    <View className="flex-1">
                        <Text className="font-bold text-slate-900 dark:text-white text-base">{item.title}</Text>
                        <Text className="text-slate-500 text-sm">{item.description}</Text>
                    </View>
                    <Text className="text-xs text-slate-400">{item.timestamp}</Text>
                </View>
            )}
        />
      </View>
    </View>
  );
}
