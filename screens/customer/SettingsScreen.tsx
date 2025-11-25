
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { MaterialIcons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const SettingRow = ({ icon, title, type = 'link', value, onToggle, color = "#64748b" }: any) => (
    <TouchableOpacity 
        disabled={type === 'switch'}
        onPress={type === 'link' ? () => {} : undefined}
        className="flex-row items-center justify-between p-4 bg-white dark:bg-slate-800 mb-[1px]"
    >
        <View className="flex-row items-center gap-4">
            <MaterialIcons name={icon} size={24} color={color} />
            <Text className="text-base text-slate-900 dark:text-white">{title}</Text>
        </View>
        {type === 'switch' ? (
            <Switch value={value} onValueChange={onToggle} trackColor={{true: '#137fec'}} />
        ) : (
            <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
        )}
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="p-4 pt-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex-row items-center">
         <TouchableOpacity onPress={() => navigation.goBack()}><MaterialIcons name="arrow-back" size={24} color="#1e293b" /></TouchableOpacity>
         <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white">Settings</Text>
         <View className="w-6" />
      </View>

      <ScrollView className="flex-1 p-4">
        <Text className="text-sm font-bold text-slate-500 uppercase mb-2 px-2">Notifications</Text>
        <View className="rounded-xl overflow-hidden mb-6">
            <SettingRow icon="notifications" title="Push Notifications" type="switch" value={pushEnabled} onToggle={setPushEnabled} color="#137fec" />
            <SettingRow icon="email" title="Email Notifications" type="switch" value={emailEnabled} onToggle={setEmailEnabled} color="#137fec" />
        </View>

        <Text className="text-sm font-bold text-slate-500 uppercase mb-2 px-2">Display</Text>
        <View className="rounded-xl overflow-hidden mb-6">
            <SettingRow icon="dark-mode" title="Dark Mode" type="switch" value={darkMode} onToggle={setDarkMode} color="#8b5cf6" />
            <SettingRow icon="format-size" title="Text Size" color="#8b5cf6" />
        </View>

        <Text className="text-sm font-bold text-slate-500 uppercase mb-2 px-2">Account</Text>
        <View className="rounded-xl overflow-hidden mb-6">
            <SettingRow icon="lock" title="Change Password" color="#f59e0b" />
            <SettingRow icon="credit-card" title="Payment Methods" color="#f59e0b" />
            <SettingRow icon="delete" title="Delete Account" color="#ef4444" />
        </View>
      </ScrollView>
    </View>
  );
}
