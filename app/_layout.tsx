import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import 'react-native-reanimated';

import { LoanProvider } from '@/contexts/LoanContext';
import { SessionProvider } from '@/contexts/SessionContext';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <SessionProvider>
      <LoanProvider>
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="login" />
            <Stack.Screen name="register" />
            <Stack.Screen name="dashboard/index" />
            <Stack.Screen name="dashboard/search" />
            <Stack.Screen name="dashboard/book/[id]" />
            <Stack.Screen name="dashboard/history" />
            <Stack.Screen name="dashboard/profile" />
            <Stack.Screen name="dashboard/admin" />
            <Stack.Screen name="dashboard/teacher" />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
      </LoanProvider>
    </SessionProvider>
  );
}
