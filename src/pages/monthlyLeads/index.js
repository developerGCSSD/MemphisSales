import {useIsFocused} from '@react-navigation/native';
import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Dimensions,
  ImageBackground,
  ActivityIndicator,
  SafeAreaView,
  Platform,
  FlatList,
} from 'react-native';
import {bindActionCreators} from 'redux';
import {connect} from 'react-redux';
import moment from 'moment';
import {getNotifications} from '../../redux/actions/settingDataActions';
import GetRequests from '../../apis/dashboard/getRequests';
import LeadCard from '../../components/leadCard';
import Header from '../../components/header';
import {COLORS} from '../../res/colors';
import styles from './styles';

const MonthlyLeads = props => {
  const {navigation} = props;
  const {width, height} = Dimensions.get('window');
  const [unReadedNotifications, setUnReadedNotifications] = useState(0);
  const [monthlyRequests, setMonthlyRequests] = useState([]);
  const [loading, setLoading] = useState(true);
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

  useEffect(() => {
    !loading ? setLoading(true) : null;
    GetRequests(
      props.systemUser.id,
      props.systemUser.company_id,
      30,
      props.systemUser.token,
    )
      .then(response => {
        setLoading(false);
        setMonthlyRequests(response);
      })
      .catch(error => {
        setLoading(false);
        console.error('GetRequestsCall', error);
      });
  }, [isFocused]);

  return (
    <SafeAreaView style={styles.mainView}>
      <ImageBackground
        style={{
          marginBottom: height / 30,
          height: Platform.OS == 'android' ? height / 10 : height / 11.5,
        }}
        source={require('../../../assets/images/rectangle.png')}>
        <Header
          leftIcon
          leftViewStyle={{bottom: 6}}
          leftPress={() => navigation.goBack()}
          centerText="Monthly Leads"
          notifications
          notificationsCount={unReadedNotifications}
          notificationsPress={() => navigation.navigate('Notifications')}
          notificationsViewStyle={{
            left: unReadedNotifications > 0 ? width / 6 : width / 4.5,
            width: width / 8,
          }}
          mainViewStyle={{top: 15}}
        />
      </ImageBackground>

      {loading ? (
        <View style={styles.loadView}>
          <ActivityIndicator
            style={{marginTop: height / 10}}
            color={COLORS.purple}
          />
        </View>
      ) : monthlyRequests?.requests?.length > 0 ? (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={monthlyRequests.requests}
          renderItem={({item, index}) => (
            <LeadCard
              viewStyle={{
                marginBottom:
                  monthlyRequests.requests.length - 1 == index
                    ? height / 10
                    : 15,
              }}
              lead={item}
              onPress={() =>
                navigation.navigate('leadDetails', {
                  lead: item,
                  statuses: monthlyRequests.statuses,
                })
              }
              onAssignmentPress={() => {
                navigation.navigate('Assignments', {lead: item});
              }}
            />
          )}></FlatList>
      ) : (
        <View style={styles.emptyView}>
          <Text style={styles.emptyText}>No Content Found</Text>
        </View>
      )}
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

export default connect(mapStateToProps, mapDispatchToProps)(MonthlyLeads);
