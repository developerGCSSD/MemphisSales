import React, {useEffect, useState} from 'react';
import {
  Dimensions,
  FlatList,
  SafeAreaView,
  View,
  Text,
  ImageBackground,
  Platform,
} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import {bindActionCreators} from 'redux';
import {connect} from 'react-redux';
import NotificationSection from '../../components/notificationSection';
import {getNotifications} from '../../redux/actions/settingDataActions';
import MarkNotifyAsRead from '../../apis/notification/markNotifyAsRead';
import Header from '../../components/header';
import styles from './styles';

const Notifications = props => {
  const {navigation, notifications} = props;
  const {height} = Dimensions.get('window');
  const [reload, setReload] = useState(false);
  const isFocused = useIsFocused();

  useEffect(() => {
    props.getNotifications(props.systemData?.id, 1, props.systemData?.token);
  }, [isFocused, reload]);

  return (
    <SafeAreaView style={styles.mainView}>
      <ImageBackground
        resizeMode="stretch"
        style={{
          bottom: Platform.OS == 'android' ? height / 50 : height / 18,
          height: Platform.OS == 'android' ? height / 8 : height / 9,
        }}
        source={require('../../../assets/images/menuRectangle.png')}>
        <Header
          leftIcon
          leftPress={() => {
            navigation.goBack();
          }}
          centerText={'Notifications'}
          mainViewStyle={{top: height / 24}}
        />
      </ImageBackground>

      {notifications?.requestNotifications?.length == 0 ? (
        <View style={styles.noContentView}>
          <Text style={styles.noContentText}>No content found</Text>
        </View>
      ) : (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={notifications?.requestNotifications}
          renderItem={({item, index}) => (
            <NotificationSection
              item={item.StaffNotification}
              onPress={(flag, nav, fun) => {
                console.log(nav, item.StaffNotification.read);
                nav && item.StaffNotification.read
                  ? null
                  : MarkNotifyAsRead(
                      flag == 0
                        ? {
                            notification_id: item.StaffNotification.id,
                          }
                        : {
                            staff_id: props.systemData?.id,
                          },
                      props.systemData?.token,
                    )
                      .then(() => {
                        if (fun) {
                          setReload(!reload);
                          fun();
                        }
                      })
                      .catch(error => console.error(error, 'MarkNotifyAsRead'));

                if (nav) {
                  item.StaffNotification.request_id
                    ? navigation.navigate('leadDetails', {
                        requestID: item.StaffNotification.request_id,
                      })
                    : null;
                }
              }}
              mainViewStyle={{
                borderBottomWidth:
                  index + 1 == notifications?.requestNotifications?.length
                    ? 0
                    : 1,
                marginBottom:
                  notifications?.requestNotifications?.length == index + 1
                    ? height / 30
                    : 2,
              }}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  return {
    notifications: state.settingDataReducer?.notifications?.data,
    systemData: state.authReducer?.systemUser?.data,
  };
};

const mapDispatchToProps = dispatch => {
  return bindActionCreators({getNotifications}, dispatch);
};

export default connect(mapStateToProps, mapDispatchToProps)(Notifications);
