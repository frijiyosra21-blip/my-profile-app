import React, { useState } from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import PortfolioScreen from './screens/PortfolioScreen';
import ContactScreen from './screens/ContactScreen';
import { getTheme } from './theme';
import type { ColorSchemeName } from 'react-native';

export type RootStackParamList = {
  Home: undefined;
  Portfolio: undefined;
  Contact: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  // 🌗 État pour le mode clair/sombre
  const [colorScheme, setColorScheme] = useState<'light' | 'dark'>('light'); // ✅ corrigé ici

  const theme = getTheme(colorScheme);

  return (
    <NavigationContainer theme={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: theme.colors.background },
          headerTintColor: theme.colors.text,
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      >
        <Stack.Screen name="Home">
          {(props) => (
            <HomeScreen
              {...props}
              colorScheme={colorScheme}
              setColorScheme={setColorScheme}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Portfolio" component={PortfolioScreen} />
        <Stack.Screen name="Contact" component={ContactScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
