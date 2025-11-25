import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuth } from '@/context/AuthContext';

export default function OperatorHome() {
  const router = useRouter();
  const { user } = useAuth();

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <View className="px-6 pt-16 pb-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-slate-500 dark:text-slate-400 text-sm font-medium">Welcome back,</Text>
            <Text className="text-2xl font-bold text-slate-900 dark:text-white">{user?.name || 'Operator'}</Text>
          </View>
          <View className="w-10 h-10 bg-primary/10 rounded-full items-center justify-center">
            <MaterialIcons name="admin-panel-settings" size={24} color="#ec1313" />
          </View>
        </View>
      </View>

      <ScrollView className="flex-1 p-6">
        {/* Main Action */}
        <TouchableOpacity 
          onPress={() => router.push('/(operator)/scanner')}
          className="w-full h-48 bg-primary rounded-3xl items-center justify-center shadow-lg shadow-primary/30 mb-8"
        >
          <View className="w-20 h-20 bg-white/20 rounded-full items-center justify-center mb-4">
            <MaterialIcons name="qr-code-scanner" size={40} color="white" />
          </View>
          <Text className="text-white text-2xl font-bold tracking-wide">SCAN TICKET</Text>
          <Text className="text-white/80 text-sm mt-1">Tap to open camera</Text>
        </TouchableOpacity>

        {/* Stats Grid */}
        <Text className="text-lg font-bold text-slate-900 dark:text-white mb-4">Today's Overview</Text>
        <View className="flex-row gap-4 mb-4">
          <View className="flex-1 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
            <Text className="text-slate-500 dark:text-slate-400 text-sm mb-2">Total Scans</Text>
            <Text className="text-3xl font-bold text-slate-900 dark:text-white">128</Text>
          </View>
          <View className="flex-1 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
            <Text className="text-slate-500 dark:text-slate-400 text-sm mb-2">Valid Entry</Text>
            <Text className="text-3xl font-bold text-green-500">115</Text>
          </View>
        </View>
        <View className="flex-row gap-4">
          <View className="flex-1 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
            <Text className="text-slate-500 dark:text-slate-400 text-sm mb-2">Invalid/Warnings</Text>
            <Text className="text-3xl font-bold text-red-500">13</Text>
          </View>
          <View className="flex-1 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
            <Text className="text-slate-500 dark:text-slate-400 text-sm mb-2">Capacity</Text>
            <Text className="text-3xl font-bold text-blue-500">64%</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}