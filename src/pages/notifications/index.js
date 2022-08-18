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
import {bindActionCreators} from 'redux';
import {connect} from 'react-redux';
import NotificationSection from '../../components/notificationSection';
import {getNotifications} from '../../redux/actions/settingDataActions';
import MarkNotifyAsRead from '../../apis/notification/markNotifyAsRead';
import LoadingModal from '../../components/loadingModal';
import Header from '../../components/header';
import styles from './styles';

const Notifications = props => {
  const {navigation, notifications} = props;
  const [loadingModal, setLoadingModal] = useState(false);
  const {height} = Dimensions.get('window');

  useEffect(() => {
    notifications == undefined
      ? props.getNotifications(props.systemData?.id, 1, props.systemData?.token)
      : null;
  }, []);

  return (
    <SafeAreaView style={styles.mainView}>
      <LoadingModal isVisible={loadingModal} />

      <ImageBackground
        style={{height: Platform.OS == 'android' ? height / 10 : height / 11.5}}
        source={require('../../../assets/images/rectangle.png')}>
        <Header
          leftIcon
          leftPress={() => {
            navigation.goBack();
          }}
          centerText={'Notifications'}
          mainViewStyle={{top: 15}}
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
              navigation={navigation}
              title={item.StaffNotification.title}
              date={item.StaffNotification.created}
              image={require('../../../assets/images/guestImage.png')}
              imageUrl={item.StaffNotification.img_url}
              read={item.StaffNotification.read}
              onPress={flag => {
                MarkNotifyAsRead(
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
                    navigation.navigate('Dashboard');
                  })
                  .catch(error => console.error(error, 'MarkNotifyAsRead'));
              }}
              index={index}
              mainViewStyle={{
                borderBottomWidth:
                  index + 1 == notifications?.requestNotifications?.length
                    ? 0
                    : 1,
                marginBottom:
                  notifications?.requestNotifications?.length == index + 1
                    ? height / 5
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
