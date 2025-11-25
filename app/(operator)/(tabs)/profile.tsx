import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuth } from '@/context/AuthContext';

export default function OperatorProfileScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const [autoFocus, setAutoFocus] = React.useState(true);
  const [flashlight, setFlashlight] = React.useState(false);
  const [haptic, setHaptic] = React.useState(true);

  const SettingRow = ({ icon, title, type = 'link', value, onToggle, color = "#64748b" }: any) => (
    <View className="flex-row items-center justify-between p-4 bg-white dark:bg-slate-800 mb-[1px]">
        <View className="flex-row items-center gap-4">
            <MaterialIcons name={icon} size={24} color={color} />
            <Text className="text-base text-slate-900 dark:text-white">{title}</Text>
        </View>
        {type === 'switch' ? (
            <Switch value={value} onValueChange={onToggle} trackColor={{true: '#ec1313'}} />
        ) : (
            <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
        )}
    </View>
  );

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="px-6 pt-16 pb-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
         <Text className="text-2xl font-bold text-slate-900 dark:text-white">Profile & Settings</Text>
      </View>

      <ScrollView className="flex-1 p-4">
        <Text className="text-sm font-bold text-slate-500 uppercase mb-2 px-2">Account</Text>
        <View className="rounded-xl overflow-hidden mb-6 bg-white dark:bg-slate-800">
            <View className="p-4 flex-row justify-between border-b border-slate-100 dark:border-slate-700">
                <View className="flex-row gap-4 items-center">
                    <MaterialIcons name="person" size={24} color="#1e293b" />
                    <Text className="text-base text-slate-900 dark:text-white">Operator Name</Text>
                </View>
                <Text className="text-slate-500">{user?.name}</Text>
            </View>
            <View className="p-4 flex-row justify-between">
                <View className="flex-row gap-4 items-center">
                    <MaterialIcons name="badge" size={24} color="#1e293b" />
                    <Text className="text-base text-slate-900 dark:text-white">ID</Text>
                </View>
                <Text className="text-slate-500">{user?.id.toUpperCase()}</Text>
            </View>
        </View>

        <Text className="text-sm font-bold text-slate-500 uppercase mb-2 px-2">Scanner Configuration</Text>
        <View className="rounded-xl overflow-hidden mb-6">
            <SettingRow icon="center-focus-strong" title="Auto-Focus" type="switch" value={autoFocus} onToggle={setAutoFocus} />
            <SettingRow icon="flashlight-on" title="Flashlight on Scan" type="switch" value={flashlight} onToggle={setFlashlight} />
            <SettingRow icon="vibration" title="Haptic Feedback" type="switch" value={haptic} onToggle={setHaptic} />
        </View>

        <Text className="text-sm font-bold text-slate-500 uppercase mb-2 px-2">Session</Text>
        <TouchableOpacity onPress={signOut} className="bg-white dark:bg-slate-800 p-4 rounded-xl items-center flex-row justify-center gap-2 mb-8">
            <MaterialIcons name="logout" size={20} color="#ef4444" />
            <Text className="text-red-500 font-bold">Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}