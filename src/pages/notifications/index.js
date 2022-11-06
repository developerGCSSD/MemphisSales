import React, {useEffect} from 'react';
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
import Header from '../../components/header';
import styles from './styles';

const Notifications = props => {
  const {navigation, notifications} = props;
  const {height} = Dimensions.get('window');

  useEffect(() => {
    notifications == undefined
      ? props.getNotifications(props.systemData?.id, 1, props.systemData?.token)
      : null;
  }, []);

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
              item={item}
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
