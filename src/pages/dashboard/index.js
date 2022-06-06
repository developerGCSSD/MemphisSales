import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  Dimensions,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
  ImageBackground,
  Platform,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import moment from 'moment';
import { getNotifications } from '../../redux/actions/settingDataActions';
import GetRequests from '../../apis/dashboard/getRequests';
import LeadCard from '../../components/leadCard';
import Header from '../../components/header';
import Card from '../../components/card';
import { dashboardCards } from '../../res/constants';
import { COLORS } from '../../res/colors';
import styles from './styles';

const Dashboard = props => {
  const { navigation, route } = props;
  const { width, height } = Dimensions.get('window');
  const getType = route.params?.type;
  const [unReadedNotifications, setUnReadedNotifications] = useState(0);
  const [type, setType] = useState(getType ?? 6);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const isFocused = useIsFocused();
  let flatListRef = useRef();

  useEffect(() => {
    flatListRef.current != undefined
      ? flatListRef.current.scrollToOffset({ animated: true, offset: 0 })
      : null;

    props.getNotifications(props.systemUser?.id, 1, props.systemUser?.token);
  }, [isFocused]);

  useEffect(() => {
    !loading ? setLoading(true) : null;
    GetRequests(
      props.systemUser.id,
      props.systemUser.company_id,
      type,
      props.systemUser.token,
    )
      .then(response => {
        setLoading(false);
        setRequests(response);
      })
      .catch(error => {
        setLoading(false);
        console.error('GetRequestsCall', error);
      });
  }, [type, isFocused]);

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
          centerText="Dashboard"
          notifications
          notificationsCount={unReadedNotifications}
          notificationsPress={() => props.navigation.navigate('Notifications')}
          notificationsViewStyle={{
            left: unReadedNotifications > 0 ? width / 6 : width / 4.5,
            width: width / 8,
          }}
          mainViewStyle={{ top: 15 }}
        />
      </ImageBackground>

      <>
        <View style={styles.cardsMainView}>
          <View style={styles.cardsView}>
            <Card
              color={type == 6 ? COLORS.darkBlue : COLORS.lightBlue}
              text="Incoming Leads"
              onPress={() => {
                if (type != 6) {
                  setLoading(true);
                  setType(6);
                }
              }}
            />
            <Card
              color={type == 8 ? COLORS.darkBlue : COLORS.lightBlue}
              text="Monthly Leads"
              onPress={() => {
                if (type != 8) {
                  setLoading(true);
                  setType(8);
                }
              }}
            />
          </View>

          <View
            style={{
              ...styles.cardsView,
              marginTop: 10,
            }}>
            <Card
              color={type == 2 ? COLORS.darkBlue : COLORS.lightBlue}
              text="Pending Operator Reply"
              onPress={() => {
                if (type != 2) {
                  setLoading(true);
                  setType(2);
                }
              }}
            />
            <Card
              color={type == 4 ? COLORS.darkBlue : COLORS.lightBlue}
              text="Pending Client Reply"
              onPress={() => {
                if (type != 4) {
                  setLoading(true);
                  setType(4);
                }
              }}
            />
          </View>

          <View
            style={{
              ...styles.cardsView,
              marginTop: 10,
            }}>
            <Card
              color={type == 20 ? COLORS.darkBlue : COLORS.lightBlue}
              text="Confirmed Files"
              onPress={() => {
                if (type != 20) {
                  setLoading(true);
                  setType(20);
                }
              }}
            />

            <Card
              color={type == 30 ? COLORS.darkBlue : COLORS.lightBlue}
              text="Delegated Requests"
              onPress={() => {
                if (type != 30) {
                  setLoading(true);
                  setType(30);
                }
              }}
            />
          </View>
        </View>

        <View style={styles.headerView}>
          <Text style={styles.header}>
            {dashboardCards.filter(item => item.id == type)[0].name}
          </Text>
        </View>

        {loading ? (
          <View style={styles.loadView}>
            <ActivityIndicator color={COLORS.purple} />
          </View>
        ) : requests?.requests?.length > 0 ? (
          <FlatList
            ref={flatListRef}
            showsVerticalScrollIndicator={false}
            style={{ marginTop: 10 }}
            data={requests.requests}
            renderItem={({ item, index }) => (
              <LeadCard
                viewStyle={{
                  marginBottom:
                    requests.requests.length - 1 == index ? height / 10 : 0,
                }}
                email={item.Client.email}
                arrival={moment(new Date(item.Request.arrival_date)).format(
                  'DD MMMM, Y',
                )}
                tag={item.Department.name}
                world={item.Source.source}
                flag={item.Client?.Country?.nationality}
                id={item.Request.id}
                onPress={() =>
                  navigation.navigate('leadDetails', {
                    lead: item,
                    statuses: requests.statuses,
                    statusColor: dashboardCards.filter(
                      item => item.id == type,
                    )[0].color,
                  })
                }
              />
            )}></FlatList>
        ) : (
          <View style={styles.emptyView}>
            <Text style={styles.emptyText}>No Content Found</Text>
          </View>
        )}
      </>
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'DASHBOARD');
  return {
    notifications: state.settingDataReducer?.notifications?.data,
    systemUser: state.authReducer?.systemUser?.data,
  };
};

const mapDispatchToProps = dispatch => {
  return bindActionCreators({ getNotifications }, dispatch);
};

export default connect(mapStateToProps, mapDispatchToProps)(Dashboard);
