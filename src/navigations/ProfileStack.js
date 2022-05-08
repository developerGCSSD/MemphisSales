import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Profile from '../pages/profile';

export default function ProfileStack({route}) {
  const Stack = createNativeStackNavigator();
  const screen = route.params?.screen;

  return (
    <Stack.Navigator
      initialRouteName={screen ?? 'Profile'}
      screenOptions={{gestureEnabled: false}}>
      <Stack.Screen
        name="Profile"
        component={Profile}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
}
