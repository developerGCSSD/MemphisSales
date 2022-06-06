import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MyLeads from '../pages/myLeads';
import Notifications from '../pages/notifications';


export default function MyLeadsStack({ route }) {
  const Stack = createNativeStackNavigator();
  const screen = route.params?.screen;

  return (
    <Stack.Navigator
      initialRouteName={screen ?? 'MyLeads'}
      screenOptions={{ gestureEnabled: false }}>
      <Stack.Screen
        name="MyLeads"
        component={MyLeads}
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
