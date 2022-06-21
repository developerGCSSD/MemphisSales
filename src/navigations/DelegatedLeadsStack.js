import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import delegatedLeads from '../pages/delegatedLeads';

export default function DelegatedLeadsStack({route}) {
  const Stack = createNativeStackNavigator();
  const screen = route.params?.screen;

  return (
    <Stack.Navigator
      initialRouteName={screen ?? 'DelegatedLeads'}
      screenOptions={{gestureEnabled: false}}>
      <Stack.Screen
        name="DelegatedLeads"
        component={delegatedLeads}
        options={{headerShown: false, animation: 'none'}}
      />
    </Stack.Navigator>
  );
}
