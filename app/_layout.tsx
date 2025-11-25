import React from 'react';
import { Stack } from 'expo-router';
import { AuthProvider } from '@/context/AuthContext';
import { TicketProvider } from '@/context/TicketContext';

export default function RootLayout() {
  return (
    <AuthProvider>
      <TicketProvider>
        <Stack screenOptions={{ headerShown: false }} initialRouteName="index">
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="role-selection" />
          
          {/* Auth Group */}
          <Stack.Screen name="(auth)/auth-selection" />
          <Stack.Screen name="(auth)/phone-binding" />
          <Stack.Screen name="(auth)/login" />
          
          {/* Main Flows */}
          <Stack.Screen name="(customer)" />
          <Stack.Screen name="(operator)" />
        </Stack>
      </TicketProvider>
    </AuthProvider>
  );
}