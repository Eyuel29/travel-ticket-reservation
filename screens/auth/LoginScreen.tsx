import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { MaterialIcons } from '@expo/vector-icons';

export default function LoginScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'Login'>>();
  const { role } = route.params;
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Mock login logic
    if (role === 'customer') {
      navigation.reset({ index: 0, routes: [{ name: 'CustomerTabs' }] });
    } else {
      navigation.reset({ index: 0, routes: [{ name: 'OperatorTabs' }] });
    }
  };

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark p-4">
      <View className="flex-row items-center mb-6">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#64748b" />
        </TouchableOpacity>
      </View>

      <View className="flex-1 items-center pt-10">
        <View className="w-16 h-16 bg-primary/10 rounded-full items-center justify-center mb-6">
          <MaterialIcons name={role === 'customer' ? 'confirmation-number' : 'admin-panel-settings'} size={32} color="#137fec" />
        </View>
        
        <Text className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          {role === 'operator' ? 'Operator Login' : 'Welcome Back'}
        </Text>
        <Text className="text-slate-600 dark:text-slate-400 text-base mb-8 text-center">
          {role === 'operator' ? 'Enter your credentials to access scanner.' : 'Sign in to access your tickets.'}
        </Text>

        <View className="w-full gap-4">
          <Input 
            label={role === 'operator' ? 'Username / PIN' : 'Email'}
            icon="person"
            placeholder={role === 'operator' ? 'Enter ID' : 'you@example.com'}
            value={email}
            onChangeText={setEmail}
          />
          <Input 
            label="Password"
            icon="lock"
            placeholder="Enter password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          
          <TouchableOpacity className="items-end">
            <Text className="text-primary font-medium">Forgot Password?</Text>
          </TouchableOpacity>

          <Button title="Sign In" onPress={handleLogin} className="mt-4" />
        </View>
      </View>
    </View>
  );
}