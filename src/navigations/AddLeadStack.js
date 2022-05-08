import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AddLead from '../pages/addLead';

export default function AddLeadStack({route}) {
  const Stack = createNativeStackNavigator();
  const screen = route.params?.screen;

  return (
    <Stack.Navigator
      initialRouteName={screen ?? 'AddLead'}
      screenOptions={{gestureEnabled: false}}>
      <Stack.Screen
        name="AddLead"
        component={AddLead}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
}
