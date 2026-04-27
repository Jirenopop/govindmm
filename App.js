import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';
import CameraScreen from './src/screens/CameraScreen';
import ResultScreen from './src/screens/ResultScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import GroceryScreen from './src/screens/GroceryScreen';
import { AppProvider } from './src/context/AppContext';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Dashboard"
          screenOptions={{
            headerStyle: { backgroundColor: '#22c55e' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        >
          <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Daily Dashboard' }} />
          <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Your Profile' }} />
          <Stack.Screen name="Grocery" component={GroceryScreen} options={{ title: 'Grocery List' }} />
          <Stack.Screen name="Camera" component={CameraScreen} options={{ title: 'Scan Food' }} />
          <Stack.Screen name="Result" component={ResultScreen} options={{ title: 'Analysis Result' }} />
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Food Scanner AI' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}
