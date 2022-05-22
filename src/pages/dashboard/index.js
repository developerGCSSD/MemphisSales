import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  Dimensions,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import moment from 'moment';
import GetRequests from '../../apis/Dashboard/getRequests';
import LeadCard from '../../components/leadCard';
import Header from '../../components/header';
import Card from '../../components/card';
import { dashboardCards } from '../../res/constants';
import { COLORS } from '../../res/colors';
import styles from './styles';

const Dashboard = ({ navigation }) => {
  const { width, height } = Dimensions.get('window');
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState(6);
  const isFocused = useIsFocused();
  let flatListRef = useRef();

  useEffect(() => {
    console.log('fo');
    flatListRef.current != undefined
      ? flatListRef.current.scrollToOffset({ animated: true, offset: 0 })
      : null;
  }, [isFocused]);

  useEffect(() => {
    !loading ? setLoading(true) : null;
    GetRequests(5, 1, type)
      .then(response => {
        setLoading(false);
        setRequests(response);
      })
      .catch(error => {
        setLoading(false);
        console.error('GetRequestsCall', error);
      });
  }, [type, isFocused]);

  return (
    <SafeAreaView style={styles.mainView}>
      <Header
        leftIconImage={require('../../../assets/images/menu.png')}
        leftIconImageStyle={{ width: 20, height: 15 }}
        centerText="Dashboard"
        rightImage={require('../../../assets/images/greyNotifications.png')}
        rightImageStyle={{ left: width / 12 }}
      />

      <>
        <View style={styles.cardsMainView}>
          <View style={styles.cardsView}>
            <Card
              color={COLORS.blue1}
              text="Incoming Leads"
              onPress={() => {
                if (type != 6) {
                  setLoading(true);
                  setType(6)
                }
              }}
            />
            <Card
              color={COLORS.green}
              text="Monthly Leads"
              onPress={() => {
                if (type != 8) {
                  setLoading(true);
                  setType(8)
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
              color={COLORS.orange}
              text="pending Operator Reply"
              onPress={() => {
                if (type != 2) {
                  setLoading(true);
                  setType(2)
                }
              }}
            />
            <Card
              color={COLORS.blue2}
              text="Pending Client Reply"
              onPress={() => {
                if (type != 4) {
                  setLoading(true);
                  setType(4)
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
            <ActivityIndicator color={COLORS.green} />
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

export default Dashboard;
