import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'success';
  loading?: boolean;
  icon?: keyof typeof MaterialIcons.glyphMap;
  disabled?: boolean;
  className?: string;
}

export default function Button({ onPress, title, variant = 'primary', loading, icon, disabled, className }: ButtonProps) {
  const baseStyle = "h-12 rounded-xl flex-row items-center justify-center px-6";
  
  let bgStyle = "bg-primary";
  let textStyle = "text-white font-bold text-base";
  let iconColor = "white";

  if (variant === 'secondary') {
    bgStyle = "bg-slate-200 dark:bg-slate-800";
    textStyle = "text-slate-900 dark:text-white font-bold text-base";
    iconColor = "#1e293b"; 
  } else if (variant === 'outline') {
    bgStyle = "bg-transparent border border-slate-300 dark:border-slate-600";
    textStyle = "text-slate-700 dark:text-slate-300 font-bold text-base";
    iconColor = "#334155";
  } else if (variant === 'danger') {
    bgStyle = "bg-error";
    textStyle = "text-white font-bold text-base";
  } else if (variant === 'success') {
    bgStyle = "bg-success";
    textStyle = "text-white font-bold text-base";
  }

  if (disabled) {
    bgStyle = "bg-slate-300 dark:bg-slate-700";
    textStyle = "text-slate-500 dark:text-slate-400 font-bold text-base";
  }

  return (
    <TouchableOpacity 
      onPress={onPress} 
      disabled={disabled || loading}
      className={`${baseStyle} ${bgStyle} ${className}`}
    >
      {loading ? (
        <ActivityIndicator color={iconColor} />
      ) : (
        <>
          {icon && <MaterialIcons name={icon} size={24} color={disabled ? "#94a3b8" : iconColor} style={{ marginRight: 8 }} />}
          <Text className={textStyle}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}