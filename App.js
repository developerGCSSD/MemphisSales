import React, {useEffect,useState} from 'react';
import {Alert, Dimensions, LogBox, Text, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {useNetInfo} from '@react-native-community/netinfo';
import Toast from 'react-native-toast-message';
import 'react-native-gesture-handler';
import {Provider} from 'react-redux';
import {requestPermission} from './src/notifications/FCMService';
import {initializeZoom} from './src/apis/zoom/ZoomAPIs';
import AuthStack from './src/navigation/AuthStack';
import storeConfig from './src/redux/store';
// import { useDispatch } from 'react-redux';
import {COLORS} from './src/res/colors';
import './helpers/Interceptors/requestInterceptor'
import './helpers/Interceptors/responseInterceptor'
import { StackActions,NavigationActions  } from '@react-navigation/native';
import notifee, { EventType } from '@notifee/react-native';
import SyncStorage from 'sync-storage';
import {navigationRef, isReadyRef, routeNameRef} from './src/navigation/rootNavigation';
import AuditLog from './src/apis/reports/auditlog'
import { notificationRegister } from './src/notifications/FCMService';
import { removeUserSession, retrieveUserSession } from './src/res/Methods';
import store from './src/redux/store';
import * as rootNavigation from './src/navigation/rootNavigation'
const App = () => {
  let userData = store.getState()?.authReducer?.systemUser
  const [stop, setStop] = useState(false);

  useEffect(() => {

    const onRegister = token => {
      console.log('APP ON REGISTER NOTIFICATIONS', token);
      SyncStorage.set('FCMToken', token);
    };

    notificationRegister(onRegister, onOpenNotification);

    notifee.onForegroundEvent(({ type, detail }) => {
      switch (type) {
        case EventType.DISMISSED:
          console.log('User dismissed notification', detail.notification);
          break;
        case EventType.PRESS:
          {
            console.log('User Clicked notification', detail.notification?.data?.requestId);
            detail?.notification?.data?.requestId
              ? rootNavigation?.replace('DashboardStack', {
                screen: 'leadDetails',
                requestID: detail?.notification?.data?.requestId,
                params:{requestID: detail?.notification.data.requestId, whatsapp: true} 
              })
              : 
              rootNavigation.navigate('DashboardStack');

            notifee
              .decrementBadgeCount()
              .then(() => {
                console.log('decrement');
              })
              .catch(error => console.error('BADGE COUNT DECREMENT', error));
          }
          break;
      }
    });

    retrieveUserSession('userToken')
      .then(userData => {
        if (userData) {
          const response = JSON.parse(userData);
          console.log("response rfom splach", response);
          if (response?.data?.register_from_mobile_app)
          rootNavigation?.replace('Dummy');
          // else dispatch({ type: 'RETRIEVE_DATA', payload: response });
        } else setTimeout(() => rootNavigation.replace('Login'), 3000);
      })
      .catch(error => console.error('RETRIEVE TOKEN', error));
  }, []);

  useEffect(() => {
    if (userData?.data?.id && stop == false) {
      setStop(true);
      setTimeout(() => {
        retrieveUserSession('notification').then(notificationData => {
          console.log('notificationDataaa', notificationData);
          const response = !!notificationData
            ? JSON.parse(notificationData)
            : notificationData;
          if (response)
            onOpenNotification(response);
          else rootNavigation.replace('DashboardStack');
        });
      }, 3000);
    }
  }, [userData]);

  const onOpenNotification = notification => {
    console.log("notification app.js",notification);
    // Alert.alert("onOpenNotification app.js")
    notifee
      .decrementBadgeCount()
      .then(() => console.log('BADGE COUNT DECREMENT'))
      .catch(error => console.error('BADGE COUNT DECREMENT', error));

    removeUserSession('notification');
    notification?.data?.requestId
      ? rootNavigation?.replace('DashboardStack', {
        screen: 'leadDetails',
        requestID: notification.data.requestId,
        params:{requestID: notification.data.requestId, whatsapp: true} 
        })
      : rootNavigation.navigate('DashboardStack');
  };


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

  const userToken = store.getState().authReducer?.systemUser?.data?.token

  return (
    <Provider store={storeConfig}>
    <NavigationContainer
      ref={navigationRef}
      onReady={() => {
        isReadyRef.current = true;
        routeNameRef.current = navigationRef.current.getCurrentRoute().name;
      }}
      onStateChange={async () => {
        const previousRouteName = routeNameRef.current;
        const currentRouteName = navigationRef.current.getCurrentRoute().name;

        if (previousRouteName !== currentRouteName && !!userToken) {
          AuditLog(`${currentRouteName}`, 'View', userToken, [{"view":true},{"view":false}]);
        }

      // Save the current route name for later comparison
      routeNameRef.current = currentRouteName;
    }}
    >        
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
