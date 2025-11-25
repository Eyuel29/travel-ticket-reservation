
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { MaterialIcons } from '@expo/vector-icons';

export default function HelpSupportScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const FAQItem = ({ q }: {q: string}) => (
    <TouchableOpacity className="py-4 border-b border-slate-200 dark:border-slate-700 flex-row justify-between items-center">
        <Text className="text-slate-900 dark:text-white font-medium flex-1">{q}</Text>
        <MaterialIcons name="expand-more" size={24} color="#94a3b8" />
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="p-4 pt-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex-row items-center">
         <TouchableOpacity onPress={() => navigation.goBack()}><MaterialIcons name="arrow-back" size={24} color="#1e293b" /></TouchableOpacity>
         <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white">Help & Support</Text>
         <View className="w-6" />
      </View>

      <View className="p-4">
        <View className="flex-row items-center bg-white dark:bg-slate-800 rounded-lg px-3 h-12 mb-6">
            <MaterialIcons name="search" size={24} color="#94a3b8" />
            <TextInput placeholder="Search for help" className="flex-1 ml-2 text-base" />
        </View>

        <Text className="text-lg font-bold text-slate-900 dark:text-white mb-2">Frequently Asked Questions</Text>
        <View className="bg-white dark:bg-slate-800 rounded-xl px-4 mb-6">
            <FAQItem q="How do I reset my password?" />
            <FAQItem q="Is my ticket refundable?" />
            <FAQItem q="Where can I find my QR code?" />
        </View>

        <Text className="text-lg font-bold text-slate-900 dark:text-white mb-2">Contact Us</Text>
        <View className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden mb-6">
            <TouchableOpacity className="flex-row items-center p-4 border-b border-slate-100 dark:border-slate-700">
                <MaterialIcons name="email" size={24} color="#137fec" style={{ marginRight: 12 }} />
                <Text className="flex-1 text-slate-900 dark:text-white font-medium">Email Support</Text>
                <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
            </TouchableOpacity>
            <TouchableOpacity className="flex-row items-center p-4">
                <MaterialIcons name="chat" size={24} color="#137fec" style={{ marginRight: 12 }} />
                <Text className="flex-1 text-slate-900 dark:text-white font-medium">Live Chat</Text>
                <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
            </TouchableOpacity>
        </View>

        <TouchableOpacity 
            onPress={() => navigation.navigate('ReportIssue')}
            className="bg-white dark:bg-slate-800 rounded-xl p-4 flex-row items-center"
        >
            <MaterialIcons name="bug-report" size={24} color="#137fec" style={{ marginRight: 12 }} />
            <Text className="flex-1 text-slate-900 dark:text-white font-medium">Report an Issue</Text>
            <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
