import React, {useEffect} from 'react';
import {Dimensions, LogBox, Text, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {useNetInfo} from '@react-native-community/netinfo';
import Toast from 'react-native-toast-message';
import notifee from '@notifee/react-native';
import SyncStorage from 'sync-storage';
import 'react-native-gesture-handler';
import {Provider} from 'react-redux';
import {requestPermission} from './src/notifications/FCMService';
import {initializeZoom} from './src/apis/zoom/ZoomAPIs';
import AuthStack from './src/navigation/AuthStack';
import storeConfig from './src/redux/store';
import {COLORS} from './src/res/colors';

const App = () => {
  const {width} = Dimensions.get('window');
  const internetConnection = useNetInfo();

  useEffect(() => {
    const onRegister = token => {
      console.log('APP ON REGISTER NOTIFICATIONS', token);
      SyncStorage.set('FCMToken', token);
    };
    requestPermission(onRegister);

    notifee.setBadgeCount(0).then(() => console.log('BADGE COUNT REMOVED'));

    initializeZoom();
  }, []);

  LogBox.ignoreAllLogs(true);

  return (
    <Provider store={storeConfig}>
      <NavigationContainer>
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
      </NavigationContainer>
    </Provider>
  );
};

export default App;
