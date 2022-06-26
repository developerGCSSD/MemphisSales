import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ConfirmedFiles from '../pages/confirmedFiles';
import Notifications from '../pages/notifications';

export default function AddLeadStack({ route }) {
  const Stack = createNativeStackNavigator();
  const screen = route.params?.screen;

  return (
    <Stack.Navigator
      initialRouteName={screen ?? 'ConfirmedFiles'}
      screenOptions={{ gestureEnabled: false }}>
      <Stack.Screen
        name="ConfirmedFiles"
        component={ConfirmedFiles}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Notifications"
        component={Notifications}
        options={{ headerShown: false, animation: 'none' }}
      />
    </Stack.Navigator>
  );
}
