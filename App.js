import 'react-native-gesture-handler';
import React from 'react';
import {LogBox} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import AuthStack from './src/navigations/AuthStack';

const App = () => {
  LogBox.ignoreAllLogs(true);

  return (
    <NavigationContainer>
      <AuthStack />
      <Toast />
    </NavigationContainer>
  );
};

export default App;
