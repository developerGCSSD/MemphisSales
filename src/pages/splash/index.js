import React, {useEffect, useState} from 'react';
import {View, Image, Alert} from 'react-native';
import notifee, {EventType} from '@notifee/react-native';
import {connect, useDispatch} from 'react-redux';
import SyncStorage from 'sync-storage';
import {notificationRegister} from '../../notifications/FCMService';
import {removeUserSession, retrieveUserSession} from '../../res/Methods';
import styles from './styles';

const Splash = props => {
  const {navigation} = props;
  const [stop, setStop] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    const onRegister = token => {
      console.log('APP ON REGISTER NOTIFICATIONS', token);
      SyncStorage.set('FCMToken', token);
    };

    notificationRegister(onRegister, onOpenNotification);

    notifee.onForegroundEvent(({type, detail}) => {
      switch (type) {
        case EventType.DISMISSED:
          console.log('User dismissed notification', detail.notification);
          break;
        case EventType.PRESS:
          {
            detail?.notification?.data?.requestId
            ? navigation?.replace('DashboardStack', {
                screen: 'leadDetails',
                requestID: detail?.notification?.data?.requestId,
              })
            : 
            navigation.navigate('DashboardStack')       
              .decrementBadgeCount()
              .then(() => console.log('BADGE COUNT DECREMENT'))
              .catch(error => console.error('BADGE COUNT DECREMENT', error));

            detail?.notification?.data?.requestId
              ? navigation?.replace('DashboardStack', {
                  screen: 'leadDetails',
                  requestID: detail?.notification.data.requestId,
                })
              : navigation.navigate('DashboardStack');
          }
          break;
      }
    });

    retrieveUserSession('userToken')
      .then(userData => {
        if (userData) {
          const response = JSON.parse(userData);

          if (response?.data?.register_from_mobile_app)
            navigation.replace('Dummy');
          else dispatch({type: 'RETRIEVE_DATA', payload: response});
        } else setTimeout(() => navigation.replace('Login'), 3000);
      })
      .catch(error => console.error('RETRIEVE TOKEN', error));
  }, []);

  useEffect(() => {
    if (props.systemData?.data?.id && stop == false) {
      setStop(true);
      setTimeout(() => {
        retrieveUserSession('notification').then(notificationData => {
          console.log('notificationData', notificationData);
          const response = !!notificationData
            ? JSON.parse(notificationData)
            : notificationData;
          if (response) onOpenNotification(response);
          else navigation.replace('DashboardStack');
        });
      }, 3000);
    }
  }, [props.systemData]);

  const onOpenNotification = notification => {
    console.log(notification, 'DATA NOTIFYYYYYYYYYYY');
    console.log(notification.data.requestId, 'DATA NOTIFYYYYYYYYYYY');
    notifee
      .decrementBadgeCount()
      .then(() => console.log('BADGE COUNT DECREMENT'))
      .catch(error => console.error('BADGE COUNT DECREMENT', error));

    removeUserSession('notification');

    notification?.data?.requestId
      ? navigation?.replace('DashboardStack', {
          screen: 'leadDetails',
          requestID: notification.data.requestId,
        })
      : navigation.navigate('DashboardStack');
  };

  return (
    <View style={styles.mainView}>
      <Image
        style={styles.image}
        source={require('../../../assets/images/logo.png')}
      />
    </View>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'SPLASH');
  return {
    systemData: state.authReducer.systemUser,
  };
};

export default connect(mapStateToProps, null)(Splash);
