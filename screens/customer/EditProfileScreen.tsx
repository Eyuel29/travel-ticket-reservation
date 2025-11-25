
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { MaterialIcons } from '@expo/vector-icons';

export default function EditProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [name, setName] = useState('Alex Doe');
  const [email, setEmail] = useState('alex.doe@email.com');
  const [phone, setPhone] = useState('(123) 456-7890');

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="p-4 pt-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex-row items-center justify-between">
         <TouchableOpacity onPress={() => navigation.goBack()}><Text className="text-primary text-base">Cancel</Text></TouchableOpacity>
         <Text className="text-lg font-bold text-slate-900 dark:text-white">Edit Profile</Text>
         <TouchableOpacity onPress={() => navigation.goBack()}><Text className="text-primary font-bold text-base">Done</Text></TouchableOpacity>
      </View>

      <View className="p-6 items-center">
        <View className="relative mb-8">
            <Image 
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMtLCqXfEO9MXhbuq0XrDq3nkozSL2ZFzOS7sDgCYKF7324fQDo5PWwrUjDzecKO7H3PcL0hsACSZLU93nn8skYX0hsImDAyNUSgOgy0uv4xhveG-Yg0IDuh2aFrdDtMODKGRP9a3HEp6pPsBH1SJVIoywcjlo2uiHHwCmr2aQlaeZdO2tnMDQe8ERlHNEiRauUQKtbj3iXgRGOnG0e1VAwGcDYMUckjB2UlPWZeFcVinYHAhpovBWphXjX8G37jEQf4KphEf9jrA' }}
                className="w-32 h-32 rounded-full"
            />
            <TouchableOpacity className="absolute bottom-0 right-0 w-10 h-10 bg-primary rounded-full items-center justify-center border-4 border-white dark:border-slate-900">
                <MaterialIcons name="camera-alt" size={18} color="white" />
            </TouchableOpacity>
        </View>

        <View className="w-full gap-4">
            <Input label="Full Name" value={name} onChangeText={setName} />
            <Input label="Email" value={email} onChangeText={setEmail} />
            <Input label="Phone" value={phone} onChangeText={setPhone} />
        </View>
      </View>

      <View className="mt-auto p-4 border-t border-slate-200 dark:border-slate-800">
        <Button title="Save Changes" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}
