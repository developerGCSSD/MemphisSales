import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Dimensions,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import moment from 'moment';
import GetRequests from '../../apis/Dashboard/getRequests';
import LeadCard from '../../components/leadCard';
import Header from '../../components/header';
import Card from '../../components/card';
import {COLORS} from '../../res/colors';
import styles from './styles';

const Dashboard = ({navigation}) => {
  const {width, height} = Dimensions.get('window');
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState(6);
  const cards = [
    {id: 6, name: 'Incoming Leads', color: COLORS.blue1},
    {id: 8, name: 'Monthly Leads', color: COLORS.green},
    {id: 2, name: 'pending Operator Reply', color: COLORS.orange},
    {id: 4, name: 'Pending Client Reply', color: COLORS.blue2},
  ];

  useEffect(() => {
    setLoading(true);
    GetRequests(5, 1, type)
      .then(response => {
        setLoading(false);
        setRequests(response);
      })
      .catch(error => {
        setLoading(false);
        console.error('GetRequests', error);
      });
  }, [type]);

  return (
    <View style={styles.mainView}>
      <Header
        leftIconImage={require('../../../assets/images/menu.png')}
        leftIconImageStyle={{width: 20, height: 15}}
        centerText="Dashboard"
        rightImage={require('../../../assets/images/greyNotifications.png')}
        rightImageStyle={{left: width / 12}}
      />

      <>
        <View style={{alignItems: 'center'}}>
          <View
            style={{
              flexDirection: 'row',
              width: width * 0.95,
              justifyContent: 'space-between',
            }}>
            <Card
              color={COLORS.blue1}
              text="Incoming Leads"
              onPress={() => setType(6)}
            />
            <Card
              color={COLORS.green}
              text="Monthly Leads"
              onPress={() => setType(8)}
            />
          </View>

          <View
            style={{
              flexDirection: 'row',
              width: width * 0.95,
              justifyContent: 'space-between',
              marginTop: 10,
            }}>
            <Card
              color={COLORS.orange}
              text="pending Operator Reply"
              onPress={() => setType(2)}
            />
            <Card
              color={COLORS.blue2}
              text="Pending Client Reply"
              onPress={() => setType(4)}
            />
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            width: width * 0.9,
            alignSelf: 'center',
            justifyContent: 'space-between',
            marginTop: height / 20,
          }}>
          <Text style={{fontSize: 14, fontWeight: '700', color: COLORS.blue1}}>
            {cards.filter(item => item.id == type)[0].name}
          </Text>
          {requests?.requests?.length > 4 && !loading ? (
            <TouchableOpacity>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '400',
                  color: COLORS.blue1,
                  textDecorationLine: 'underline',
                }}>
                View All
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {loading ? (
          <View style={{height: height / 2, justifyContent: 'center'}}>
            <ActivityIndicator color={COLORS.green} />
          </View>
        ) : requests?.requests?.length > 0 ? (
          <FlatList
            style={{marginTop: 10}}
            data={requests.requests}
            renderItem={({item, index}) => (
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
                    statusColor: cards.filter(item => item.id == type)[0].color,
                  })
                }
              />
            )}></FlatList>
        ) : (
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              height: height / 2,
            }}>
            <Text
              style={{
                color: COLORS.green,
                fontWeight: '500',
                fontSize: 12,
              }}>
              No Content Found
            </Text>
          </View>
        )}
      </>
    </View>
  );
};

export default Dashboard;
