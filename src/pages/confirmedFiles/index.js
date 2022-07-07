import {useIsFocused} from '@react-navigation/native';
import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Dimensions,
  ImageBackground,
  SafeAreaView,
  Platform,
} from 'react-native';
import {bindActionCreators} from 'redux';
import {connect} from 'react-redux';
import {getNotifications} from '../../redux/actions/settingDataActions';
import Header from '../../components/header';
import styles from './styles';

const ConfirmedFiles = props => {
  const {navigation} = props;
  const {width, height} = Dimensions.get('window');
  const [unReadedNotifications, setUnReadedNotifications] = useState(null);
  const isFocused = useIsFocused();

  useEffect(() => {
    props.getNotifications(props.systemUser?.id, 1, props.systemUser?.token);
  }, [isFocused]);

  useEffect(() => {
    let unRead = [];
    if (props.notifications) {
      unRead = props.notifications?.requestNotifications.filter(
        notify => notify?.StaffNotification.read == false,
      );
      setUnReadedNotifications(unRead.length);
      console.log('finish');
    }
  }, [props.notifications]);

  return (
    <SafeAreaView style={styles.mainView}>
      <ImageBackground
        style={{
          marginBottom: height / 30,
          height: Platform.OS == 'android' ? height / 10 : height / 11.5,
        }}
        source={require('../../../assets/images/rectangle.png')}>
        <Header
          leftText={''}
          centerText="Confirmed Files"
          centerViewStyle={{width: '40%', right: width / 15}}
          notifications
          notificationsCount={unReadedNotifications}
          notificationsPress={() => navigation.navigate('Notifications')}
          notificationsViewStyle={{
            left: unReadedNotifications > 0 ? width / 10 : width / 6.5,
            width: width / 8,
          }}
          mainViewStyle={{top: 15}}
        />
      </ImageBackground>

      <View style={styles.emptyView}>
        <Text style={styles.emptyText}>No Content Found</Text>
      </View>
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'Monthly Leads');
  return {
    notifications: state.settingDataReducer?.notifications?.data,
    systemUser: state.authReducer?.systemUser?.data,
  };
};

const mapDispatchToProps = dispatch => {
  return bindActionCreators({getNotifications}, dispatch);
};

export default connect(mapStateToProps, mapDispatchToProps)(ConfirmedFiles);
