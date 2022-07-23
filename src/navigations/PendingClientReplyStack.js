import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Notifications from '../pages/notifications';
import LeadDetails from '../pages/leadDetails';
import Message from '../pages/message';
import WhatsAppMessage from '../pages/message/whatsapp';
import Assignments from '../pages/assignments';
import leadsByType from '../pages/leadsByType';

export default function PendingClientReplyStack({ route }) {
  const Stack = createNativeStackNavigator();
  const screen = route.params?.screen;

  return (
    <Stack.Navigator
      initialRouteName={screen ?? 'MonthlyLeads'}
      screenOptions={{ gestureEnabled: false }}>
      <Stack.Screen
        name="PendingClientReply"
        component={leadsByType}
        initialParams={{ type: 4, header: 'Pending Client Reply' }}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="leadDetails"
        component={LeadDetails}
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
