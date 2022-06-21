import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Notifications from '../pages/notifications';
import MonthlyLeads from '../pages/monthlyLeads';
import LeadDetails from '../pages/leadDetails';
import Dashboard from '../pages/dashboard';
import Message from '../pages/message';
import Menu from '../pages/menu';
import Assignments from '../pages/assignments';

export default function DashboardStack({route}) {
  const Stack = createNativeStackNavigator();
  const screen = route.params?.screen;
  const type = route.params?.type;

  return (
    <Stack.Navigator
      initialRouteName={screen ?? 'Dashboard'}
      screenOptions={{gestureEnabled: false}}>
      <Stack.Screen
        name="Dashboard"
        component={Dashboard}
        initialParams={{type: type}}
        options={{headerShown: false, animation: 'none'}}
      />

      <Stack.Screen
        name="leadDetails"
        component={LeadDetails}
        options={{headerShown: false, animation: 'none'}}
      />

      <Stack.Screen
        name="Assignments"
        component={Assignments}
        options={{headerShown: false, animation: 'none'}}
      />

      <Stack.Screen
        name="Message"
        component={Message}
        options={{headerShown: false, animation: 'none'}}
      />

      <Stack.Screen
        name="Notifications"
        component={Notifications}
        options={{headerShown: false, animation: 'none'}}
      />

      <Stack.Screen
        name="Menu"
        component={Menu}
        options={{headerShown: false, animation: 'none'}}
      />

      <Stack.Screen
        name="MonthlyLeads"
        component={MonthlyLeads}
        options={{headerShown: false, animation: 'none'}}
      />
    </Stack.Navigator>
  );
}
