import React from 'react';
import { Stack } from 'expo-router';

export default function OperatorLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="scanner" options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="manual-entry" options={{ presentation: 'modal' }} />
        <Stack.Screen name="validation-result" options={{ gestureEnabled: false }} />
    </Stack>
  );
}