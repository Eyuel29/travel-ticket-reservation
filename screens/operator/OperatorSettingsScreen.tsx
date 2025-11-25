
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { MaterialIcons } from '@expo/vector-icons';

export default function OperatorSettingsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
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
      <View className="p-4 pt-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex-row items-center">
         <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white pl-10">Settings</Text>
         <TouchableOpacity onPress={() => navigation.goBack()}><Text className="text-primary font-bold">Done</Text></TouchableOpacity>
      </View>

      <ScrollView className="flex-1 p-4">
        <Text className="text-sm font-bold text-slate-500 uppercase mb-2 px-2">Account</Text>
        <View className="rounded-xl overflow-hidden mb-6 bg-white dark:bg-slate-800">
            <View className="p-4 flex-row justify-between border-b border-slate-100 dark:border-slate-700">
                <View className="flex-row gap-4 items-center">
                    <MaterialIcons name="person" size={24} color="#1e293b" />
                    <Text className="text-base text-slate-900 dark:text-white">Operator Name</Text>
                </View>
                <Text className="text-slate-500">Alex Smith</Text>
            </View>
            <View className="p-4 flex-row justify-between">
                <View className="flex-row gap-4 items-center">
                    <MaterialIcons name="badge" size={24} color="#1e293b" />
                    <Text className="text-base text-slate-900 dark:text-white">ID</Text>
                </View>
                <Text className="text-slate-500">OP-12345</Text>
            </View>
        </View>

        <Text className="text-sm font-bold text-slate-500 uppercase mb-2 px-2">Scanner</Text>
        <View className="rounded-xl overflow-hidden mb-6">
            <SettingRow icon="center-focus-strong" title="Auto-Focus" type="switch" value={autoFocus} onToggle={setAutoFocus} />
            <SettingRow icon="flashlight-on" title="Flashlight on Scan" type="switch" value={flashlight} onToggle={setFlashlight} />
            <SettingRow icon="vibration" title="Haptic Feedback" type="switch" value={haptic} onToggle={setHaptic} />
        </View>

        <Text className="text-sm font-bold text-slate-500 uppercase mb-2 px-2">Session</Text>
        <View className="rounded-xl overflow-hidden mb-6">
            <TouchableOpacity className="bg-white dark:bg-slate-800 p-4 flex-row items-center justify-between">
                <View className="flex-row gap-4 items-center">
                    <MaterialIcons name="bar-chart" size={24} color="#1e293b" />
                    <Text className="text-base text-slate-900 dark:text-white">Session Statistics</Text>
                </View>
                <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
            </TouchableOpacity>
        </View>

        <TouchableOpacity className="bg-primary/10 p-4 rounded-xl items-center mb-4">
            <Text className="text-primary font-bold">End Session</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.reset({index:0, routes:[{name:'RoleSelection'}]})} className="bg-transparent border border-slate-200 p-4 rounded-xl items-center">
            <Text className="text-slate-500 font-bold">Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
