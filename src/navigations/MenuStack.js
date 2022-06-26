import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Menu from '../pages/menu';
import Profile from '../pages/profile';

export default function MenuStack({route}) {
  const Stack = createNativeStackNavigator();
  const screen = route.params?.screen;

  return (
    <Stack.Navigator
      initialRouteName={screen ?? 'Menu'}
      screenOptions={{gestureEnabled: false}}>
      <Stack.Screen
        name="Menu"
        component={Menu}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="Profile"
        component={Profile}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
}
