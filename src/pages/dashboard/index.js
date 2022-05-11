import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, Dimensions} from 'react-native';
import Header from '../../components/header';
import Card from '../../components/card';
import {COLORS} from '../../res/colors';
import styles from './styles';
import LeadCard from '../../components/leadCard';
import GetRequests from '../../apis/Dashboard/getRequests';

const Dashboard = ({navigation}) => {
  const {width, height} = Dimensions.get('window');
  const [type, setType] = useState(6);
  const cards = [
    {id: 6, name: 'Incoming Leads', color: COLORS.blue1},
    {id: 8, name: 'Monthly Leads', color: COLORS.green},
    {id: 2, name: 'pending Operator Reply', color: COLORS.orange},
    {id: 4, name: 'Pending Client Reply', color: COLORS.blue2},
  ];

  // useEffect(() => {
  //   GetRequests(5, 1, type)
  //     .then(response => {
  //       console.log(response?.requests);
  //     })
  //     .catch(error => console.log('GetRequests', error));
  // }, [type]);

  return (
    <View style={styles.mainView}>
      <Header
        leftIconImage={require('../../../assets/images/menu.png')}
        leftIconImageStyle={{width: 20, height: 15}}
        centerText="Dashboard"
        rightImage={require('../../../assets/images/greyNotifications.png')}
        rightImageStyle={{left: width / 12}}
      />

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

      <View style={{marginTop: height / 20}}>
        <View
          style={{
            flexDirection: 'row',
            width: width * 0.9,
            alignSelf: 'center',
            justifyContent: 'space-between',
          }}>
          <Text style={{fontSize: 14, fontWeight: '700', color: COLORS.blue1}}>
            {cards.filter(item => item.id == type)[0].name}
          </Text>
          {type != 4 ? (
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
      </View>

      {type == 6 ? (
        <>
          <LeadCard
            email="Aya@gcssd.com"
            arrival="Arrival: 30 April, 2022"
            tag="Cororate Sales"
            world="N/A"
            flag="Egyption"
            id=" 857152"
            onPress={() =>
              navigation.navigate('leadDetails', {
                lead: {
                  email: 'Aya@gcssd.com',
                  salesEmail: 'Yassminalaa@Memphis.com',
                  arrival: 'Arrival: 30 April, 2022',
                  tag: 'Cororate Sales',
                  world: 'N/A',
                  flag: 'Egyption',
                  id: ' 857152',
                  saleName: 'Yassmin Alaa',
                  time: '2 days, 19 hours ago',
                  submmitDate: '05 March, 2022',
                  submmitTime: '04:17 PM',
                  status: cards.filter(item => item.id == type)[0],
                },
              })
            }
          />

          <LeadCard
            email="Gcssd@gmail.com"
            arrival="Arrival: 01 June, 2022"
            tag="Cororate Sales"
            world="N/A"
            flag="Egyption"
            id="857150"
            onPress={() =>
              navigation.navigate('leadDetails', {
                lead: {
                  email: 'Gcssd@gmail.com',
                  salesEmail: 'Atefmoustafa@Memphis.com',
                  arrival: 'Arrival: 01 June, 2022',
                  tag: 'Cororate Sales',
                  world: 'N/A',
                  flag: 'Egyption',
                  id: '857150',
                  saleName: 'Atef Moustafa',
                  time: '2 days, 19 hours ago',
                  submmitDate: '21 May, 2022',
                  submmitTime: '01:15 PM',
                  status: cards.filter(item => item.id == type)[0],
                },
              })
            }
          />
        </>
      ) : type == 8 ? (
        <>
          <LeadCard
            email="Aya@gcssd.com"
            arrival="Arrival: 30 April, 2022"
            tag="Cororate Sales"
            world="N/A"
            flag="Egyption"
            id=" 857152"
            onPress={() =>
              navigation.navigate('leadDetails', {
                lead: {
                  email: 'Aya@gcssd.com',
                  salesEmail: 'Yassminalaa@Memphis.com',
                  arrival: 'Arrival: 30 April, 2022',
                  tag: 'Cororate Sales',
                  world: 'N/A',
                  flag: 'Egyption',
                  id: ' 857152',
                  saleName: 'Yassmin Alaa',
                  time: '2 days, 19 hours ago',
                  submmitDate: '05 March, 2022',
                  submmitTime: '04:17 PM',
                  status: cards.filter(item => item.id == type)[0],
                },
              })
            }
          />

          <LeadCard
            email="nkhaled@gcssd.com"
            arrival="Arrival: 01 May, 2022"
            tag="Cororate Sales"
            world="N/A"
            flag="Egyption"
            id="857144"
            onPress={() =>
              navigation.navigate('leadDetails', {
                lead: {
                  email: 'Gcssd@gmail.com',
                  salesEmail: 'Ahmedfayez@Memphis.com',
                  arrival: 'Arrival: 01 June, 2022',
                  tag: 'Cororate Sales',
                  world: 'N/A',
                  flag: 'Egyption',
                  id: '857150',
                  saleName: 'Ahmed Fayez',
                  time: '2 days, 19 hours ago',
                  submmitDate: '21 May, 2022',
                  submmitTime: '01:15 PM',
                  status: cards.filter(item => item.id == type)[0],
                },
              })
            }
          />

          <LeadCard
            email="Gcssd@gmail.com"
            arrival="Arrival: 01 June, 2022"
            tag="Cororate Sales"
            world="N/A"
            flag="Egyption"
            id="857150"
            onPress={() =>
              navigation.navigate('leadDetails', {
                lead: {
                  email: 'Gcssd@gmail.com',
                  salesEmail: 'Atefmoustafa@Memphis.com',
                  arrival: 'Arrival: 01 June, 2022',
                  tag: 'Cororate Sales',
                  world: 'N/A',
                  flag: 'Egyption',
                  id: '857150',
                  saleName: 'Atef Moustafa',
                  time: '2 days, 19 hours ago',
                  submmitDate: '21 May, 2022',
                  submmitTime: '01:15 PM',
                  status: cards.filter(item => item.id == type)[0],
                },
              })
            }
          />
        </>
      ) : type == 2 ? (
        <LeadCard
          email="nkhaled@gcssd.com"
          arrival="Arrival: 01 May, 2022"
          tag="Cororate Sales"
          world="N/A"
          flag="Egyption"
          id="857144"
          onPress={() =>
            navigation.navigate('leadDetails', {
              lead: {
                email: 'Gcssd@gmail.com',
                salesEmail: 'Ahmedfayez@Memphis.com',
                arrival: 'Arrival: 01 June, 2022',
                tag: 'Cororate Sales',
                world: 'N/A',
                flag: 'Egyption',
                id: '857150',
                saleName: 'Ahmed Fayez',
                time: '2 days, 19 hours ago',
                submmitDate: '21 April, 2022',
                submmitTime: '10:30 PM',
                status: cards.filter(item => item.id == type)[0],
              },
            })
          }
        />
      ) : type == 4 ? (
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            height: height / 2,
          }}>
          <Text
            style={{
              color: cards.filter(item => item.id == type)[0].color,
              fontWeight: '500',
              fontSize: 12,
            }}>
            No Content Found
          </Text>
        </View>
      ) : null}
    </View>
  );
};

export default Dashboard;
