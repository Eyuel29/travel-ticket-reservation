
import React from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { MaterialIcons } from '@expo/vector-icons';
import Button from '../../components/Button';
import Input from '../../components/Input';

export default function ReportIssueScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="p-4 pt-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex-row items-center justify-between">
         <Text className="text-lg font-bold text-slate-900 dark:text-white flex-1 text-center">Report an Issue</Text>
         <TouchableOpacity onPress={() => navigation.goBack()}><MaterialIcons name="close" size={24} color="#1e293b" /></TouchableOpacity>
      </View>

      <ScrollView className="flex-1 p-4">
        <View className="flex-row mb-6 bg-slate-200 dark:bg-slate-800 p-1 rounded-lg">
            <TouchableOpacity className="flex-1 bg-white dark:bg-slate-700 py-2 rounded-md items-center shadow-sm">
                <Text className="font-bold text-slate-900 dark:text-white">Bug Report</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 py-2 rounded-md items-center">
                <Text className="text-slate-500 font-medium">Feedback</Text>
            </TouchableOpacity>
        </View>

        <View className="gap-4 mb-6">
            <Input label="Subject" placeholder="Enter a short summary" />
            
            <View>
                <Text className="text-slate-700 dark:text-slate-300 text-sm font-medium mb-2">Description</Text>
                <TextInput 
                    multiline 
                    numberOfLines={4} 
                    placeholder="Please describe the issue..."
                    className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-4 text-base h-32 text-slate-900 dark:text-white" 
                    style={{ textAlignVertical: 'top' }}
                />
            </View>
        </View>

        <Text className="text-slate-900 dark:text-white font-medium mb-2">Attachments (Optional)</Text>
        <View className="flex-row gap-3 mb-6">
            <TouchableOpacity className="w-24 h-24 border-2 border-dashed border-slate-300 rounded-xl items-center justify-center">
                <MaterialIcons name="add" size={32} color="#94a3b8" />
            </TouchableOpacity>
        </View>
      </ScrollView>

      <View className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <Button title="Submit Report" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}
