import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  ActivityIndicator,
  FlatList,
  Image,
} from 'react-native';
import Toast from 'react-native-toast-message';
import moment from 'moment';
import LeadDetailsCard from '../../components/leadDetailsCard';
import Header from '../../components/header';
import {COLORS} from '../../res/colors';
import styles from './styles';
import GetRequestMessages from '../../apis/Dashboard/getRequestMessages';

const LeadDetails = ({navigation, route}) => {
  const {width, height} = Dimensions.get('window');
  const statusColor = route.params?.statusColor;
  const statuses = route.params?.statuses;
  const lead = route.params.lead;
  const [messages, setMessages] = useState([]);
  const [type, setType] = useState('all');
  const [loading, setLoading] = useState(true);
  let leadStatus = '';
  for (const key in statuses) {
    if (key == lead.Request.request_status_id) leadStatus = statuses[key];
  }
  const overdueColor = [
    {name: 'lastMinuteLeads', color: '#df4759'},
    {name: 'shortRunLeads', color: COLORS.orange},
    {name: 'longRunLeads', color: COLORS.green},
  ];
  const [messageOpen, setMessageOpen] = useState(
    Array(messages.length).fill(false),
  );
  const removeHtmlEntity = /&#?[a-z0-9]+;/g;
  const removeHtmlCodeRegx = /(<([^>]+)>)/gi;

  console.log(lead.Request.id)
  
  useEffect(() => {
    setLoading(true);
    GetRequestMessages(lead.Request.id)
      .then(response => {
        setLoading(false);
        setMessages(response.RequestReply);
      })
      .catch(error => {
        setLoading(false);
        console.error('GetRequests', error);
      });
  }, []);

  // const statusColor = [
  //   {id: [6], color: COLORS.blue1},
  //   {id: [2, 3, 4], color: COLORS.orange},
  //   {id: [5, 7, 8, 9], color: COLORS.blue2},
  //   {id: [1], color: COLORS.green},
  // ];

  return (
    <View style={styles.mainView}>
      <Header
        leftIcon
        leftPress={() => navigation.goBack()}
        centerText="Lead Details"
        rightImage={require('../../../assets/images/greyNotifications.png')}
        rightImageStyle={{left: width / 12}}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <>
          <Text
            style={{
              fontSize: 14,
              fontWeight: '700',
              color: COLORS.blue1,
              width: width * 0.9,
              alignSelf: 'center',
            }}>
            Lead {lead.Request.id}
          </Text>

          <LeadDetailsCard
            email={lead.Client.email}
            arrival={moment(new Date(lead.Request.arrival_date)).format(
              'DD MMMM, Y',
            )}
            tag={lead.Department.name}
            world={lead.Source.source}
            flag={lead.Client?.Country?.nationality}
            id={lead.Request.id}
            saleName={lead.Staff.name}
            time={moment(lead.Request.last_message_time).fromNow()}
            submmitDate={moment(lead.Request.created).format('DD MMMM, Y')}
            submmitTime={moment(lead.Request.created).format('hh:mm A')}
            status={leadStatus}
            statusColor={statusColor}
            overdue={
              lead.Request.overdue_status_key == 'lastMinuteLeads'
                ? 'Last Minute Leads'
                : lead.Request.overdue_status_key == 'shortRunLeads'
                ? 'Short Run Leads'
                : lead.Request.overdue_status_key == 'longRunLeads'
                ? 'Long Run Leads'
                : 'Missing Date'
            }
            overdueColor={
              lead.Request.overdue_status_key
                ? overdueColor.filter(
                    item => item.name == lead.Request.overdue_status_key,
                  )[0].color
                : COLORS.orange
            }
          />

          <Text
            style={{
              fontSize: 14,
              fontWeight: '700',
              color: COLORS.blue1,
              width: width * 0.9,
              alignSelf: 'center',
            }}>
            Communication
          </Text>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingHorizontal: 15,
              padding: 10,
            }}>
            <TouchableOpacity onPress={() => setType('all')}>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '400',
                  color: type == 'all' ? COLORS.black : 'rgba(51, 51, 51, 0.5)',
                }}>
                All Messages
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setType('bookmark')}>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '400',
                  color:
                    type == 'bookmark' ? COLORS.black : 'rgba(51, 51, 51, 0.5)',
                }}>
                Bookmarkes
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setType('sales_replies')}>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '400',
                  color:
                    type == 'sales_replies'
                      ? COLORS.black
                      : 'rgba(51, 51, 51, 0.5)',
                }}>
                Sent
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setType('client_replies')}>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '400',
                  color:
                    type == 'client_replies'
                      ? COLORS.black
                      : 'rgba(51, 51, 51, 0.5)',
                }}>
                Client Replies
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={{
              padding: 8,
              backgroundColor: COLORS.green,
              alignItems: 'center',
              marginTop: 10,
              alignSelf: 'flex-start',
              borderRadius: 2,
              marginLeft: width / 20,
            }}
            onPress={() => {
              navigation.navigate('Reply', {lead: lead});
            }}>
            <Text
              style={{
                color: COLORS.white,
                fontSize: 12,
                fontWeight: '400',
              }}>
              New Reply
            </Text>
          </TouchableOpacity>

          {loading ? (
            <View style={{paddingTop: height / 10, justifyContent: 'center'}}>
              <ActivityIndicator color={COLORS.green} />
            </View>
          ) : messages[type]?.length > 0 ? (
            <FlatList
              showsVerticalScrollIndicator={false}
              data={messages[type]}
              style={styles.flatList}
              keyboardShouldPersistTaps="handled"
              renderItem={({item, index}) => (
                <View
                  style={{
                    ...styles.flatListView,
                    marginBottom:
                      messages[type].length - 1 == index ? height / 10 : 0,
                    borderBottomWidth:
                      messages[type].length - 1 == index ? 0 : 1,
                  }}>
                  {!messageOpen[index] ? (
                    <TouchableOpacity
                      onPress={() => {
                        let arr = Array(messages[type].length).fill(false);
                        arr[index] = true;
                        setMessageOpen(arr);
                      }}
                      style={styles.quesOpacity}>
                      <View style={styles.view}>
                        <View style={styles.msgView1}>
                          <Text style={styles.salesName}>
                            {item.real_sender}
                          </Text>

                          <Text style={styles.msgName}>
                            {item?.subject == ' ' || item.subject?.length == 0
                              ? 'no subject'
                              : item.subject}
                          </Text>
                        </View>

                        <View style={styles.msgView2}>
                          <Text style={styles.msgDate}>
                            {item.created.split(' ')[0]}
                          </Text>

                          <Image
                            style={styles.arrowImage}
                            source={require('../../../assets/images/bottomArrow2.png')}></Image>
                        </View>
                      </View>
                    </TouchableOpacity>
                  ) : (
                    <View
                      style={{
                        padding: 10,
                      }}>
                      <TouchableOpacity
                        onPress={() => {
                          let arr = JSON.parse(JSON.stringify(messageOpen));
                          arr[index] = !arr[index];
                          setMessageOpen(arr);
                        }}>
                        <View style={styles.view}>
                          <View style={styles.msgView1}>
                            <Text style={styles.salesName}>
                              {item.real_sender}
                            </Text>

                            <Text style={styles.msgName}>
                              {item.subject != ' '
                                ? item.subject
                                : 'no subject'}
                            </Text>
                          </View>

                          <View style={styles.msgView2}>
                            <Text style={styles.msgDate}>
                              {item.created.split(' ')[0]}
                            </Text>

                            <Image
                              source={require('../../../assets/images/upArrow.png')}></Image>
                          </View>
                        </View>
                      </TouchableOpacity>

                      <View style={styles.lastView}>
                        <Text style={{...styles.msgDate}}>
                          {item.message
                            .replace(removeHtmlCodeRegx, '')
                            .replace(removeHtmlEntity, '')}
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
              )}></FlatList>
          ) : (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                paddingTop: 30,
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
      </ScrollView>
    </View>
  );
};

export default LeadDetails;
