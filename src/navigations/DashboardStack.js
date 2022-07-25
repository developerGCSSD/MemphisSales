import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Notifications from '../pages/notifications';
import LeadDetails from '../pages/leadDetails';
import Dashboard from '../pages/dashboard';
import Message from '../pages/message';
import WhatsAppMessage from '../pages/message/whatsapp';
import Menu from '../pages/menu';
import Assignments from '../pages/assignments';
import leadsByType from '../pages/leadsByType';
import Search from '../pages/search';
import menu from '../pages/menu';
import departmentRequests from '../pages/departmentRequests';
import profile from '../pages/profile';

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
        name="Search"
        component={Search}
        options={{headerShown: false, animation: 'none'}}
      />

      <Stack.Screen
        name="LeadByType"
        component={leadsByType}
        options={{headerShown: false, animation: 'none'}}
      />

      <Stack.Screen
        name="Menu"
        component={menu}
        options={{headerShown: false, animation: 'none'}}
      />

      <Stack.Screen
        name="Profile"
        component={profile}
        options={{headerShown: false, animation: 'none'}}
      />

      <Stack.Screen
        name="DepartmentLeads"
        component={departmentRequests}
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
        name="WhatsAppMessage"
        component={WhatsAppMessage}
        options={{headerShown: false, animation: 'none'}}
      />

      <Stack.Screen
        name="Notifications"
        component={Notifications}
        options={{headerShown: false, animation: 'none'}}
      />
    </Stack.Navigator>
  );
}
