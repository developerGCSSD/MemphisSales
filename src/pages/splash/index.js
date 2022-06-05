import React, {useEffect} from 'react';
import {View, Image} from 'react-native';
import notifee, {EventType} from '@notifee/react-native';
import {connect, useDispatch} from 'react-redux';
import SyncStorage from 'sync-storage';
import {notificationRegister} from '../../notifications/FCMService';
import styles from './styles';
import {removeUserSession, retrieveUserSession} from '../../res/Methods';

const Splash = props => {
  const {navigation} = props;
  const dispatch = useDispatch();

  useEffect(() => {
    const onRegister = token => {
      console.log('APP ONREGISTER NOTIFICATIONS', token);
      SyncStorage.set('FCMToken', token);
    };

    const onOpenNotification = notification => {
      navigation.navigate('DashboardStack', {screen: 'Dashboard', type: 2});
    };

    notificationRegister(onRegister, onOpenNotification);

    notifee.onForegroundEvent(({type, detail}) => {
      switch (type) {
        case EventType.DISMISSED:
          console.log('User dismissed notification', detail.notification);
          break;
        case EventType.PRESS:
          navigation.navigate('DashboardStack', {screen: 'Dashboard', type: 2});
          break;
      }
    });

    //removeUserSession('userToken');

    retrieveUserSession('userToken')
      .then(userData => {
        console.log(typeof userData);
        if (userData) {
          dispatch({type: 'RETRIEVE_DATA', payload: JSON.parse(userData)});
        } else setTimeout(() => navigation.replace('Login'), 3000);
      })
      .catch(error => console.error('RETRIEVE TOKEN', error));
  }, []);

  useEffect(() => {
    if (props.systemData?.data?.id)
      setTimeout(() => navigation.replace('BottomTab'), 3000);
  }, [props.systemData]);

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
  //console.log(state, 'LOGIN');
  return {
    systemData: state.authReducer.systemUser,
  };
};

export default connect(mapStateToProps, null)(Splash);
