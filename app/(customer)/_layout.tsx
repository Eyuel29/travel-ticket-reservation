import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

import HomeScreen from './(tabs)/index';
import MyTicketsScreen from './(tabs)/tickets';
import ProfileScreen from './(tabs)/profile';

const Tab = createBottomTabNavigator();

export default function CustomerLayout() {
  return (
    <Tab.Navigator id={undefined} screenOptions={{ headerShown: false, tabBarActiveTintColor: '#137fec' }}>
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: ({color}) => <MaterialIcons name="home" size={24} color={color} /> }} />
      <Tab.Screen name="Tickets" component={MyTicketsScreen} options={{ tabBarIcon: ({color}) => <MaterialIcons name="confirmation-number" size={24} color={color} /> }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: ({color}) => <MaterialIcons name="person" size={24} color={color} /> }} /> 
    </Tab.Navigator>
  );
}