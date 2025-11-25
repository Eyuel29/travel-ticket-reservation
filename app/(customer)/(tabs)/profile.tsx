import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../types';
import { MaterialIcons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const MenuRow = ({ icon, title, onPress, color = "#1e293b" }: any) => (
    <TouchableOpacity onPress={onPress} className="flex-row items-center p-4 bg-white dark:bg-slate-800 mb-[1px]">
        <View className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-700 items-center justify-center mr-4">
            <MaterialIcons name={icon} size={24} color={color} />
        </View>
        <Text className="flex-1 text-base font-medium text-slate-900 dark:text-white">{title}</Text>
        <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="p-4 pt-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex-row items-center">
         <TouchableOpacity onPress={() => navigation.goBack()}><MaterialIcons name="arrow-back" size={24} color="#1e293b" /></TouchableOpacity>
         <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white">Profile</Text>
         <View className="w-6" />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <View className="items-center p-6 bg-white dark:bg-slate-800 mb-4">
            <Image 
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMtLCqXfEO9MXhbuq0XrDq3nkozSL2ZFzOS7sDgCYKF7324fQDo5PWwrUjDzecKO7H3PcL0hsACSZLU93nn8skYX0hsImDAyNUSgOgy0uv4xhveG-Yg0IDuh2aFrdDtMODKGRP9a3HEp6pPsBH1SJVIoywcjlo2uiHHwCmr2aQlaeZdO2tnMDQe8ERlHNEiRauUQKtbj3iXgRGOnG0e1VAwGcDYMUckjB2UlPWZeFcVinYHAhpovBWphXjX8G37jEQf4KphEf9jrA' }}
                className="w-24 h-24 rounded-full mb-4"
            />
            <Text className="text-2xl font-bold text-slate-900 dark:text-white">Alex Doe</Text>
            <Text className="text-slate-500 dark:text-slate-400">alex.doe@email.com</Text>
            <TouchableOpacity onPress={() => navigation.navigate('EditProfile')} className="mt-4 bg-primary px-4 py-2 rounded-full">
                <Text className="text-white font-bold">Edit Profile</Text>
            </TouchableOpacity>
        </View>

        {/* Stats */}
        <View className="flex-row gap-4 p-4 mb-2">
            {[{l:'Member Since', v:'2022'}, {l:'Orders', v:'42'}, {l:'Active', v:'3'}].map((s,i) => (
                <View key={i} className="flex-1 bg-white dark:bg-slate-800 p-4 rounded-xl items-center">
                    <Text className="text-slate-500 text-xs">{s.l}</Text>
                    <Text className="text-xl font-bold text-slate-900 dark:text-white">{s.v}</Text>
                </View>
            ))}
        </View>

        <Text className="px-4 py-2 text-sm font-bold text-slate-500 uppercase">Quick Actions</Text>
        <View className="rounded-xl overflow-hidden mx-4 mb-6">
            <MenuRow icon="confirmation-number" title="My Tickets" onPress={() => navigation.navigate('CustomerTabs', { screen: 'Tickets' })} color="#137fec" />
            <MenuRow icon="history" title="Order History" onPress={() => navigation.navigate('OrderHistory')} color="#137fec" />
            <MenuRow icon="event-seat" title="Reservations" onPress={() => {}} color="#137fec" />
        </View>

        <Text className="px-4 py-2 text-sm font-bold text-slate-500 uppercase">Management</Text>
        <View className="rounded-xl overflow-hidden mx-4 mb-6">
            <MenuRow icon="settings" title="Settings" onPress={() => navigation.navigate('Settings')} />
            <MenuRow icon="help-outline" title="Help & Support" onPress={() => navigation.navigate('HelpSupport')} />
            <MenuRow icon="info-outline" title="About" onPress={() => {}} />
        </View>

        <TouchableOpacity 
            onPress={() => navigation.replace('RoleSelection')}
            className="mx-4 bg-red-50 dark:bg-red-900/20 p-4 rounded-xl items-center flex-row justify-center gap-2"
        >
            <MaterialIcons name="logout" size={20} color="#ef4444" />
            <Text className="text-red-500 font-bold">Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}