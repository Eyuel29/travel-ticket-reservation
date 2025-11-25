
import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface InputProps extends TextInputProps {
  label?: string;
  icon?: keyof typeof MaterialIcons.glyphMap;
  error?: string;
  className?: string;
}

export default function Input({ label, icon, error, className, ...props }: InputProps) {
  return (
    <View className={`w-full ${className || ''}`}>
      {label && <Text className="text-slate-700 dark:text-slate-300 text-sm font-medium mb-2">{label}</Text>}
      <View className="relative w-full">
        {icon && (
          <View className="absolute left-3 top-0 bottom-0 justify-center z-10">
            <MaterialIcons name={icon} size={24} color="#94a3b8" />
          </View>
        )}
        <TextInput
          placeholderTextColor="#94a3b8"
          className={`w-full h-14 bg-white dark:bg-slate-800 border ${error ? 'border-error' : 'border-slate-300 dark:border-slate-700'} rounded-lg px-4 text-base text-slate-900 dark:text-white ${icon ? 'pl-11' : ''}`}
          {...props}
        />
      </View>
      {error && <Text className="text-error text-xs mt-1">{error}</Text>}
    </View>
  );
}
