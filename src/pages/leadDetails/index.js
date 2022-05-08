import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  FlatList,
  Image,
} from 'react-native';
import Toast from 'react-native-toast-message';
import LeadDetailsCard from '../../components/leadDetailsCard';
import Input from '../../components/input';
import Header from '../../components/header';
import {COLORS} from '../../res/colors';
import styles from './styles';

const LeadDetails = ({navigation, route}) => {
  const {width, height} = Dimensions.get('window');
  const lead = route.params?.lead;
  const [subject, setSubject] = useState('');
  const inquires = [
    {
      from: lead.email,
      subject: 'Tour1',
      created: '4/3/2022',
      staff_id: lead.saleName,
      body: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`,
    },
    {
      from: lead.saleName,
      subject: 'Tour1',
      created: '4/3/2022',
      body: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`,
    },
    {
      from: lead.email,
      subject: 'Tour1',
      created: '10/3/2022',
      staff_id: lead.saleName,
      body: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`,
    },
  ];
  const [messageOpen, setMessageOpen] = useState(
    Array(inquires.length).fill(false),
  );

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
        <Text
          style={{
            fontSize: 14,
            fontWeight: '700',
            color: COLORS.blue1,
            width: width * 0.9,
            alignSelf: 'center',
          }}>
          Lead {lead.id}
        </Text>

        <LeadDetailsCard
          email={lead.email}
          arrival={lead.arrival}
          tag={lead.tag}
          world={lead.world}
          flag={lead.flag}
          id={lead.id}
          saleName={lead.saleName}
          time={lead.time}
          submmitDate={lead.submmitDate}
          submmitTime={lead.submmitTime}
          status={lead.status}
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
          <TouchableOpacity>
            <Text
              style={{
                fontSize: 12,
                fontWeight: '400',
                color: COLORS.black,
              }}>
              All Messages
            </Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text
              style={{
                fontSize: 12,
                fontWeight: '400',
                color: 'rgba(51, 51, 51, 0.5)',
              }}>
              Bookmarkes
            </Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text
              style={{
                fontSize: 12,
                fontWeight: '400',
                color: 'rgba(51, 51, 51, 0.5)',
              }}>
              Sent
            </Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text
              style={{
                fontSize: 12,
                fontWeight: '400',
                color: 'rgba(51, 51, 51, 0.5)',
              }}>
              Client Replies
            </Text>
          </TouchableOpacity>
        </View>

        {lead.status.id == 1 ? (
          <>
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                marginVertical: height / 15,
              }}>
              <Text
                style={{
                  color: lead.status.color,
                  fontWeight: '500',
                  fontSize: 12,
                }}>
                No Content Found
              </Text>
            </View>

            <Input
              multiline
              placeholder="Subject"
              viewStyle={{
                width: width * 0.9,
                borderWidth: 1,
                borderColor: COLORS.lightGrey1,
                alignSelf: 'center',
                marginTop: 15,
              }}
              inputStyle={{
                width: width * 0.9,
                paddingHorizontal: 10,
                paddingBottom: 3,
              }}
              value={
                subject.length > 0
                  ? subject
                  : 'RE: Abu Dhabi Tour from Dubai Port'
              }
              onChangeText={val => setSubject(val)}
            />

            <Input
              multiline
              placeholder="Enter your Message"
              viewStyle={{
                width: width * 0.9,
                borderWidth: 1,
                borderColor: COLORS.lightGrey1,
                alignSelf: 'center',
                marginTop: 15,
              }}
              inputStyle={{
                paddingBottom: height / 20,
                width: width * 0.9,
                paddingHorizontal: 10,
              }}
            />

            <TouchableOpacity
              style={{
                padding: 10,
                backgroundColor: COLORS.green,
                alignItems: 'center',
                marginTop: 20,
                alignSelf: 'flex-end',
                borderRadius: 2,
                marginRight: width / 20,
                marginBottom: height / 10,
              }}
              onPress={() => {
                Toast.show({
                  position: 'bottom',
                  bottomOffset: 20,
                  type: 'success',
                  text1: 'Hello',
                  text2: 'This is some something 👋',
                });
                navigation.navigate('Dashboard');
              }}>
              <Text
                style={{
                  color: COLORS.white,
                  fontSize: 12,
                  fontWeight: '400',
                }}>
                Send message
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <FlatList
            showsVerticalScrollIndicator={false}
            data={inquires}
            style={styles.flatList}
            keyboardShouldPersistTaps="handled"
            renderItem={({item, index}) => (
              <View
                style={{
                  ...styles.flatListView,
                  marginBottom: inquires.length - 1 == index ? height / 10 : 0,
                  borderBottomWidth: inquires.length - 1 == index ? 0 : 1,
                }}>
                {!messageOpen[index] ? (
                  <TouchableOpacity
                    onPress={() => {
                      let arr = Array(inquires.length).fill(false);
                      arr[index] = true;
                      setMessageOpen(arr);
                    }}
                    style={styles.quesOpacity}>
                    <View style={styles.view}>
                      <View style={styles.msgView1}>
                        <Text style={styles.salesName}>{item.from}</Text>

                        <Text style={styles.msgName}>
                          {item?.subject == ' ' || item.subject?.length == 0
                            ? 'no subject'
                            : item.subject}
                        </Text>
                      </View>

                      <View style={styles.msgView2}>
                        <Text style={styles.msgDate}>{item.created}</Text>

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
                          <Text style={styles.salesName}>{item.from}</Text>

                          <Text style={styles.msgName}>
                            {item.subject != ' ' ? item.subject : 'no subject'}
                          </Text>
                        </View>

                        <View style={styles.msgView2}>
                          <Text style={styles.msgDate}>{item.created}</Text>

                          <Image
                            source={require('../../../assets/images/upArrow.png')}></Image>
                        </View>
                      </View>
                    </TouchableOpacity>

                    <View style={styles.lastView}>
                      <Text style={{...styles.msgDate}}>{item.body}</Text>

                      {item.staff_id ? (
                        <>
                          <Input
                            multiline
                            placeholder="Subject"
                            viewStyle={{
                              width: width * 0.9,
                              borderWidth: 1,
                              borderColor: COLORS.lightGrey1,
                              alignSelf: 'center',
                              marginTop: 15,
                            }}
                            inputStyle={{
                              width: width * 0.9,
                              paddingHorizontal: 10,
                              paddingBottom: 3,
                            }}
                            value={
                              subject.length > 0
                                ? subject
                                : `RE: ${item.subject}`
                            }
                            onChangeText={val => setSubject(val)}
                          />

                          <Input
                            multiline
                            placeholder="Reply to the message"
                            viewStyle={{
                              width: width * 0.9,
                              borderWidth: 1,
                              borderColor: COLORS.lightGrey1,
                              alignSelf: 'center',
                              marginTop: 15,
                            }}
                            inputStyle={{
                              paddingBottom: height / 20,
                              width: width * 0.9,
                              paddingHorizontal: 10,
                            }}
                          />

                          <TouchableOpacity
                            style={{
                              padding: 10,
                              backgroundColor: COLORS.green,
                              alignItems: 'center',
                              marginTop: 20,
                              alignSelf: 'flex-end',
                              borderRadius: 2,
                              marginRight: width / 20,
                            }}
                            onPress={() => {
                              let arr = JSON.parse(JSON.stringify(messageOpen));
                              arr[index] = !arr[index];
                              setMessageOpen(arr);
                            }}>
                            <Text
                              style={{
                                color: COLORS.white,
                                fontSize: 12,
                                fontWeight: '400',
                              }}>
                              Send message
                            </Text>
                          </TouchableOpacity>
                        </>
                      ) : null}
                    </View>

                    {/* {inquires.length - 1 == index ? null : (
                      <View style={styles.lineView}></View>
                    )} */}
                  </View>
                )}
              </View>
            )}></FlatList>
        )}
      </ScrollView>
    </View>
  );
};

export default LeadDetails;
