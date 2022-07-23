import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MonthlyLeads from '../pages/leadsByType';
import Assignments from '../pages/assignments';
import leadDetails from '../pages/leadDetails';
import Message from '../pages/message';
import WhatsAppMessage from '../pages/message/whatsapp';
import Notifications from '../pages/notifications';

export default function MonthlyLeadsStack({ route }) {
  const Stack = createNativeStackNavigator();
  const screen = route.params?.screen;

  return (
    <Stack.Navigator
      initialRouteName={screen ?? 'MonthlyLeads'}
      screenOptions={{ gestureEnabled: false }}>
      <Stack.Screen
        name="MonthlyLeads"
        component={MonthlyLeads}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="leadDetails"
        component={leadDetails}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="Assignments"
        component={Assignments}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="Message"
        component={Message}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="WhatsAppMessage"
        component={WhatsAppMessage}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="Notifications"
        component={Notifications}
        options={{ headerShown: false, animation: 'none' }}
      />
    </Stack.Navigator>
  );
}
