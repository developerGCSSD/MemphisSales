import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LeadDetails from '../pages/leadDetails';
import Dashboard from '../pages/dashboard';
import Message from '../pages/Message';

export default function DashboardStack({route}) {
  const Stack = createNativeStackNavigator();
  const screen = route.params?.screen;

  return (
    <Stack.Navigator
      initialRouteName={screen ?? 'Dashboard'}
      screenOptions={{gestureEnabled: false}}>
      <Stack.Screen
        name="Dashboard"
        component={Dashboard}
        options={{headerShown: false, animation: 'none'}}
      />

      <Stack.Screen
        name="leadDetails"
        component={LeadDetails}
        options={{headerShown: false, animation: 'none'}}
      />

      <Stack.Screen
        name="Message"
        component={Message}
        options={{headerShown: false, animation: 'none'}}
      />
    </Stack.Navigator>
  );
}
