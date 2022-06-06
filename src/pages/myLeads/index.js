import { useIsFocused } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Dimensions,
  ImageBackground,
  ActivityIndicator,
  SafeAreaView,
  Platform,
} from 'react-native';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { getNotifications } from '../../redux/actions/settingDataActions';
import { myleadsCards } from '../../res/constants';
import Header from '../../components/header';
import Card from '../../components/card';
import { COLORS } from '../../res/colors';
import styles from './styles';

const MyLeads = props => {
  const { navigation } = props
  const { width, height } = Dimensions.get('window');
  const [unReadedNotifications, setUnReadedNotifications] = useState(0);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState(6);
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
          centerText="My Leads"
          notifications
          notificationsCount={unReadedNotifications}
          notificationsPress={() => navigation.navigate('Notifications')}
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
              text="New Requests"
              onPress={() => {
                if (type != 6) {
                  setType(6);
                }
              }}
            />

            <Card
              color={type == 8 ? COLORS.darkBlue : COLORS.lightBlue}
              text="Contacted"
              onPress={() => {
                if (type != 8) {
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
              text="Negotiations"
              onPress={() => {
                if (type != 2) {
                  setType(2);
                }
              }}
            />
            <Card
              color={type == 4 ? COLORS.darkBlue : COLORS.lightBlue}
              text="Confirmed Deals"
              onPress={() => {
                if (type != 4) {
                  setType(4);
                }
              }}
            />
          </View>
        </View>
      </>

      <View style={styles.headerView}>
        <Text style={styles.header}>
          {myleadsCards.filter(item => item.id == type)[0].name}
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
                  statusColor: dashboardCards.filter(item => item.id == type)[0]
                    .color,
                })
              }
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
  //console.log(state, 'MY LEADS');
  return {
    notifications: state.settingDataReducer?.notifications?.data,
    systemUser: state.authReducer?.systemUser?.data,
  };
};

const mapDispatchToProps = dispatch => {
  return bindActionCreators({ getNotifications }, dispatch);
};

export default connect(mapStateToProps, mapDispatchToProps)(MyLeads);
