import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Menu from '../pages/menu';

export default function DashboardStack({route}) {
  const Stack = createNativeStackNavigator();
  const screen = route.params?.screen;

  return (
    <Stack.Navigator
      initialRouteName={screen ?? 'Menu'}
      screenOptions={{gestureEnabled: false}}>
      <Stack.Screen
        name="Menu"
        component={Menu}
        options={{headerShown: false, animation: 'none'}}
      />
    </Stack.Navigator>
  );
}
