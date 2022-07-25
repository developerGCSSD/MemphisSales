import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Notifications from '../pages/notifications';
import leadsByType from '../pages/leadsByType';
import LeadDetails from '../pages/leadDetails';
import Assignments from '../pages/assignments';
import Message from '../pages/message';

export default function AddLeadStack({route}) {
  const Stack = createNativeStackNavigator();
  const screen = route.params?.screen;

  return (
    <Stack.Navigator
      initialRouteName={screen ?? 'Unassigned'}
      screenOptions={{gestureEnabled: false}}>
      <Stack.Screen
        name="Unassigned"
        component={leadsByType}
        initialParams={{type: 40, header: 'Unassigned'}}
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
    </Stack.Navigator>
  );
}
