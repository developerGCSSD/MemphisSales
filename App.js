import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { LogBox } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import SyncStorage from 'sync-storage';
import { Provider } from 'react-redux';
import { requestPermission } from './src/notifications/FCMService';
import AuthStack from './src/navigations/AuthStack';
import storeConfig from './src/redux/store';
import { ZoomVideoSdkProvider } from '@zoom/react-native-videosdk';

const App = () => {
  useEffect(() => {
    const onRegister = token => {
      console.log('APP ONREGISTER NOTIFICATIONS', token);
      SyncStorage.set('FCMToken', token);
    };
    requestPermission(onRegister);
  }, []);

  LogBox.ignoreAllLogs(true);

  return (
    <Provider store={storeConfig}>
      <NavigationContainer>
        <ZoomVideoSdkProvider config={{
          domain: 'zoom.us',
          enableLog: true,

        }}>
          <AuthStack />
          <Toast />
        </ZoomVideoSdkProvider>

      </NavigationContainer>

    </Provider>
  );
};

export default App;
