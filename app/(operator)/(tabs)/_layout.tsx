import React from 'react';
import { Tabs } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function OperatorTabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#ec1313' }}>
      <Tabs.Screen 
        name="home" 
        options={{ 
          title: "Dashboard",
          tabBarIcon: ({color}) => <MaterialIcons name="dashboard" size={24} color={color} /> 
        }} 
      />
      <Tabs.Screen 
        name="profile" 
        options={{ 
          title: "Profile",
          tabBarIcon: ({color}) => <MaterialIcons name="person" size={24} color={color} /> 
        }} 
      />
    </Tabs>
  );
}