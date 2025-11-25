
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import Button from '../../components/Button';
import { MaterialIcons } from '@expo/vector-icons';

export default function PhoneBindingScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleBind = () => {
    navigation.reset({ index: 0, routes: [{ name: 'CustomerTabs' }] });
  };

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark p-6">
      <View className="flex-1 items-center justify-center">
        <View className="w-24 h-24 bg-primary/10 rounded-full items-center justify-center mb-8">
          <MaterialIcons name="phonelink-setup" size={48} color="#137fec" />
        </View>
        
        <Text className="text-3xl font-bold text-slate-900 dark:text-white mb-3 text-center">Bind Your Phone</Text>
        <Text className="text-slate-600 dark:text-slate-400 text-base text-center mb-12 px-4">
          Link your phone number for ticket security and easy account recovery.
        </Text>

        <View className="w-full gap-4">
          <Button title="Get Phone Number" onPress={handleBind} icon="smartphone" />
          <Button title="Skip for Now" onPress={handleBind} variant="outline" />
        </View>
      </View>
    </View>
  );
}
