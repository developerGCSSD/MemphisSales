import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import departmentRequests from '../pages/departmentRequests';
import Menu from '../pages/menu';
import Profile from '../pages/profile';
import LeadsByType from '../pages/leadsByType';
import Notifications from '../pages/notifications';
import Assignments from '../pages/assignments';
import LeadDetails from '../pages/leadDetails';
import Message from '../pages/message';
import WhatsAppMessage from '../pages/message/whatsapp';

export default function MenuStack({ route }) {
  const Stack = createNativeStackNavigator();
  const screen = route.params?.screen;

  return (
    <Stack.Navigator
      initialRouteName={screen ?? 'Menu'}
      screenOptions={{ gestureEnabled: false }}>
      <Stack.Screen
        name="Menu"
        component={Menu}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="DepartmentLeads"
        component={departmentRequests}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="LeadsByType"
        component={LeadsByType}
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

      <Stack.Screen
        name="Profile"
        component={Profile}
        options={{ headerShown: false, animation: 'none' }}
      />
    </Stack.Navigator>
  );
}
