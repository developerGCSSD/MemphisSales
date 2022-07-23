import 'react-native-gesture-handler';
import React, {useEffect} from 'react';
import {Dimensions, LogBox, Text, View} from 'react-native';
import {ZoomVideoSdkProvider} from '@zoom/react-native-videosdk';
import {NavigationContainer} from '@react-navigation/native';
import {useNetInfo} from '@react-native-community/netinfo';
import Toast from 'react-native-toast-message';
import SyncStorage from 'sync-storage';
import {Provider} from 'react-redux';
import {requestPermission} from './src/notifications/FCMService';
import AuthStack from './src/navigations/AuthStack';
import storeConfig from './src/redux/store';
import {COLORS} from './src/res/colors';

const App = () => {
  const {width, height} = Dimensions.get('window');
  const internetConnection = useNetInfo();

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
        <ZoomVideoSdkProvider
          config={{
            domain: 'zoom.us',
            enableLog: true,
          }}>
          <AuthStack />
          <Toast />
          {internetConnection.isConnected == false ? (
            <View
              style={{
                backgroundColor: COLORS.red,
                position: 'relative',
                width: width,
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: 10,
              }}>
              <Text style={{color: 'white', fontSize: 16}}>
                No Internet Connection
              </Text>
            </View>
          ) : null}
        </ZoomVideoSdkProvider>
      </NavigationContainer>
    </Provider>
  );
};

export default App;
