import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Dashboard from '../pages/dashboard';
import LeadDetails from '../pages/leadDetails';
import Reply from '../pages/reply';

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
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="leadDetails"
        component={LeadDetails}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="Reply"
        component={Reply}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
}
