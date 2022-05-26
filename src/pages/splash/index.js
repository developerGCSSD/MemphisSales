import React, {useEffect} from 'react';
import {View, Image} from 'react-native';
import notifee, {EventType} from '@notifee/react-native';
import {bindActionCreators} from 'redux';
import SyncStorage from 'sync-storage';
import {connect} from 'react-redux';
import {notificationRegister} from '../../notifications/FCMService';
import {systemLogin} from '../../redux/actions/authActions';
import styles from './styles';

const Splash = props => {
  const {navigation} = props;

  useEffect(() => {
    SyncStorage.set('stop', false);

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
  }, []);

  useEffect(() => {
    if (SyncStorage.get('stop') === false) {
      props.systemLogin(() => {
        if (
          props.systemData?.status == 200 &&
          SyncStorage.get('stop') === false
        ) {
          SyncStorage.set('stop', true);
          setTimeout(() => navigation.replace('BottomTab'), 3000);
        }
      });
    }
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
  //console.log(state, 'SPLASH');
  return {
    systemData: state.authReducer.systemUser,
  };
};

const mapDispatchToProps = dispatch =>
  bindActionCreators({systemLogin}, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(Splash);
