import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Notifications from '../pages/notifications';
import LeadDetails from '../pages/leadDetails';
import Dashboard from '../pages/dashboard';
import Message from '../pages/message';
import Reports from '../pages/reports';
import WhatsAppMessage from '../pages/message/whatsapp';
import Assignments from '../pages/assignments';
import LeadsByType from '../pages/leadsByType';
import Search from '../pages/search';
import Menu from '../pages/menu';
import DepartmentRequests from '../pages/departmentRequests';
import Profile from '../pages/profile';
import salesKPI from '../pages/salesKPI';
import confirmationRate from '../pages/confirmationRate';
import incomePerOperator from '../pages/incomePerOperator';
import Call from '../pages/Call'

export default function DashboardStack({ route }) {
  const Stack = createNativeStackNavigator();
  const screen = route.params?.screen;
  const type = route.params?.type;

  return (
    <Stack.Navigator
      initialRouteName={screen ?? 'Dashboard'}
      screenOptions={{ gestureEnabled: false }}>
      <Stack.Screen
        name="Dashboard"
        component={Dashboard}
        initialParams={{ type: type }}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="Search"
        component={Search}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="LeadsByType"
        component={LeadsByType}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="Menu"
        component={Menu}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="Profile"
        component={Profile}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="DepartmentLeads"
        component={DepartmentRequests}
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
        name="Reports"
        component={Reports}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="salesKPI"
        component={salesKPI}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="confirmationRate"
        component={confirmationRate}
        options={{ headerShown: false, animation: 'none' }}
      />

      <Stack.Screen
        name="incomePerOperator"
        component={incomePerOperator}
        options={{ headerShown: false, animation: 'none' }}
      />
      <Stack.Screen
        name="Call"
        component={Call}
        options={{ headerShown: false, animation: 'none' }}
      />

    </Stack.Navigator>
  );
}
