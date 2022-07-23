import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Splash from '../pages/splash';
import BottomTab from './BottomTab';
import Login from '../pages/login';
export default function AuthStack({ navigation }) {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{ gestureEnabled: false }}>
      <Stack.Screen
        name="Splash"
        component={Splash}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Login"
        component={Login}
        options={{ headerShown: false }}
      />


      <Stack.Screen
        name="BottomTab"
        component={BottomTab}
        initialParams={{ navigation: navigation }}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
