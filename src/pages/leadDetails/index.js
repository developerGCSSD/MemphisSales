import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  ActivityIndicator,
  FlatList,
  Image,
  SafeAreaView,
  Platform,
  ImageBackground,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { connect } from 'react-redux';
import GetRequestMessages from '../../apis/dashboard/getRequestMessages';
import LeadDetailsCard from '../../components/leadDetailsCard';
import { joinMeeting } from '../ZoomMeeting/utils/zoomHelper';
import Header from '../../components/header';
import { COLORS } from '../../res/colors';
import {
  overdueColors,
  overdue_status_key,
  statusColor,
  topTabData,
  communicationTypeData
} from '../../res/constants';
import styles from './styles';
import { getWhatsAppMessages } from '../../apis/dashboard/WhatsApp';
import Card from '../../components/card'
import { stagingUrl } from '../../apis/baseUrl'
import { startZoomMeeting } from '../../apis/Zoom/ZoomAPIs'
import Toast from 'react-native-toast-message';

const LeadDetails = props => {
  const { navigation, route } = props;
  const { width, height } = Dimensions.get('window');
  const statuses = route.params?.statuses;
  const typee = route.params?.type;
  const lead = route.params.lead;
  const [messages, setMessages] = useState({ all: [] });
  const [whatsappMessages, setWhatsappMessages] = useState({ all: [] });
  const [pageNumber, setPageNumber] = useState(1)
  const [onScrollEnd, setOnScrollEnd] = useState(false)
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState('all');
  const [communicationType, setCommunicationType] = useState('Email');
  const isFocused = useIsFocused();
  const viewMessagesPermission =
    props.systemUser?.AccessPermissions['Lead Communications']._read;
  const replyPermission =
    props.systemUser?.AccessPermissions['Lead Communications']._create;
  let leadStatus = '';
  const assignPermission =
    props.systemUser.AccessPermissions['Assign Sales Leads']._update;
  for (const key in statuses) {
    if (key == lead.Request.request_status_id)
      leadStatus = { name: statuses[key], key: key };
  }
  const notificationsCount =
    props.notifications?.requestNotifications?.length > 0
      ? props.notifications.requestNotifications.filter(
        notify => notify?.StaffNotification.read == false,
      ).length
      : 0;


  const getEmailMessages = () => {
    setLoading(true);
    GetRequestMessages(lead.Request.id, props.systemUser.token)
      .then(response => {
        setLoading(false);

        const replies = response?.RequestReply
        for (let item of Object.keys(replies)) {
          replies[item] = replies[item].filter(item => communicationType == 'Email' ? item.from_mobile == false : item.from_mobile == true)
        }

        setMessages(replies);
        console.log('Email Messages: ', replies)

      })
      .catch(error => {
        setLoading(false);
        console.error('GetRequestMessagesCall', error);
      });

  }

  const getWhatsAppConversation = (pageNumber) => {
    setLoading(true);
    const { phone_code, phone } = lead.Client;
    const clientPhoneNumber = `${phone_code}${phone}`;
    getWhatsAppMessages(pageNumber, clientPhoneNumber, lead.Request.id, props.systemUser.token).then(response => {
      setLoading(false);
      const allMessages = pageNumber > 1 ? [...whatsappMessages.all, ...response.msg] : response.msg;
      const clientReplies = allMessages.filter(item => item.WaMes.dir == true)
      const salesReplies = allMessages.filter(item => item.WaMes.dir == false)

      setWhatsappMessages({ all: allMessages, client_replies: clientReplies, sales_replies: salesReplies })
      console.log('WhatsApp Messages: ', { all: allMessages, client_replies: clientReplies, sales_replies: salesReplies })
    }).catch(error => {
      setLoading(false);
      console.error('GetRequestMessagesCall', error);
    });


  }


  const getScreenName = () => communicationType == 'WhatsApp' ? 'WhatsAppMessage' : 'Message'

  const getTopTabData = () => communicationType == 'WhatsApp' ? topTabData.filter(item => item.type != 'bookmark') : topTabData


  useEffect(() => {
    if (communicationType == 'WhatsApp')
      getWhatsAppConversation(1)

    else
      getEmailMessages()

  }, [isFocused, communicationType]);


  const MessageCard = ({ sender, cardMessage, fullMessage, date, isSalesMessage, messageType, index, messages }) => {

    return (
      <View
        style={{
          ...styles.flatListView,
          marginBottom:
            messages?.length - 1 == index ? height / 10 : 0,
          borderBottomWidth:
            messages?.length - 1 == index ? 0 : 1,
        }}>
        {isSalesMessage ? null : (
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(getScreenName(), { lead: lead });
            }}
            style={styles.replyOpacity}>
            <Image
              style={styles.arrowImage}
              source={require('../../../assets/images/reply.png')}></Image>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          onPress={() => {
            navigation.navigate(getScreenName(), {
              lead: lead,
              message: {
                isSalesMessage,
                sender,
                ...communicationType == 'Email' && { subject: cardMessage },
                message: fullMessage,
                messageType
              },

            });
          }}
          style={{
            ...styles.quesOpacity,
            width: isSalesMessage ? '100%' : '95%',
          }}>
          <View style={styles.view}>
            <View
              style={{
                width: isSalesMessage
                  ? Platform.OS == 'android'
                    ? '75%'
                    : '70%'
                  : Platform.OS == 'android'
                    ? '68%'
                    : '63%',
              }}>
              <Text style={styles.salesName}>
                {sender}
              </Text>

              <Text numberOfLines={1} style={styles.msgName}>
                {cardMessage}
              </Text>
            </View>

            <View
              style={{
                width: isSalesMessage
                  ? Platform.OS == 'android'
                    ? '20%'
                    : '25%'
                  : Platform.OS == 'android'
                    ? '26.5%'
                    : '32.2%',
              }}>
              <Text style={styles.msgDate}>
                {date}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    )
  }
  const handleZoomMeeting = () => {

    startZoomMeeting(lead.Staff.name, lead.Staff.work_mail).then(joinUrl => {
      //send joinUrl to backend
      console.log('joinUrl', joinUrl)
    }).catch(error => {
      Toast.show({
        position: 'bottom',
        type: 'error',
        text1: 'Zoom Meeting Error',
        text2: error.response.data.message,
      });
    })
  }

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
          leftPress={() => {
            navigation.goBack();
          }}
          leftViewStyle={{ bottom: 7 }}
          centerText="Lead Details"
          centerViewStyle={{ right: 10 }}
          notifications
          notificationsCount={notificationsCount}
          notificationsPress={() => navigation.navigate('Notifications')}
          notificationsViewStyle={{
            left: notificationsCount > 0 ? width / 6 : width / 4.5,
            width: width / 8,
          }}
          mainViewStyle={{ top: 15 }}
        />
      </ImageBackground>

      {
        viewMessagesPermission == 1 ?
          <View style={styles.cardsView}>
            {

              communicationTypeData.map(item => {
                return (
                  <Card
                    color={communicationType == item.type ? COLORS.blue : COLORS.black}
                    text={item.type}
                    onPress={() => { setType('all'), setCommunicationType(item.type) }}
                    image={item.image}
                    count={null}
                    cardStyles={styles.card}
                  />
                )
              })
            }

          </View>
          : null
      }

      <ScrollView
        showsVerticalScrollIndicator={false}>
        <>
          <View
            style={{
              flexDirection: 'row',
              width: width * 0.9,
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                ...styles.headerText,
                width: '50%',
              }}>
              Lead {lead.Request.id}
            </Text>

            {assignPermission == 1 ? (
              <TouchableOpacity
                style={styles.assginOpacity}
                onPress={() => {
                  navigation.navigate('Assignments', { lead: lead, type: typee });
                }}>
                <Image
                  style={{ width: 18, height: 18, marginRight: 10 }}
                  source={
                    typee == 40
                      ? require('../../../assets/images/assign.png')
                      : require('../../../assets/images/whiteDelegate.png')
                  }></Image>
                <Text style={styles.newReplyText}>
                  {typee == 40 || lead.Request.staff_id == null
                    ? 'Assign'
                    : 'Delegate'}
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>

          <LeadDetailsCard
            lead={lead}
            status={typee == null ? lead?.RequestStatus?.title : leadStatus.name}
            statusColor={
              statusColor.filter(item =>
                item.id.includes(
                  parseInt(
                    typee == null ? lead?.RequestStatus?.id : leadStatus.key,
                  ),
                ),
              )[0]?.color
            }
            overdue={
              overdue_status_key.filter(
                item => item.return == lead.Request.overdue_status_key,
              )[0]?.display ?? 'Missing Date'
            }
            overdueColor={
              lead.Request.overdue_status_key
                ? overdueColors.filter(
                  item => item.name == lead.Request.overdue_status_key,
                )[0].color
                : COLORS.orange
            }
          />

          {
            viewMessagesPermission == 1 ?
              <>
                <View style={styles.actionButtonsRow}>
                  <Text style={styles.headerText}>Communication</Text>

                  {replyPermission == 1 ? (
                    <>
                      <TouchableOpacity
                        style={styles.newReplyOpacity}
                        onPress={() => {
                          navigation.navigate(getScreenName(), { lead: lead });
                        }}>
                        <Text style={styles.newReplyText}>New Reply</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.newReplyOpacity}
                        onPress={handleZoomMeeting}>
                        <Text
                          style={{ ...styles.newReplyText, paddingHorizontal: 2 }}>
                          Call
                        </Text>
                      </TouchableOpacity>
                    </>
                  ) : null}

                </View>




                <FlatList
                  horizontal
                  contentContainerStyle={{ ...styles.topTabList, width: communicationType == 'WhatsApp' ? width * 0.75 : width }}
                  data={getTopTabData()}
                  renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => setType(item.type)}>
                      <Text
                        style={{
                          ...styles.topTabText,
                          color:
                            type == item.type
                              ? COLORS.black
                              : 'rgba(51, 51, 51, 0.5)',
                        }}>
                        {item.text}
                      </Text>
                    </TouchableOpacity>
                  )}></FlatList>



                {loading || !messages || (messages.length > 0 && !messages[type]) ? (
                  <View style={styles.loadingView}>
                    <ActivityIndicator color={COLORS.purple} />
                  </View>
                ) :

                  (communicationType == 'Email' || communicationType == 'Other') && messages[type]?.length > 0 ? (
                    <FlatList
                      showsVerticalScrollIndicator={false}
                      data={messages[type]}
                      style={styles.flatList}
                      keyboardShouldPersistTaps="handled"
                      renderItem={({ item, index }) =>
                      (
                        <MessageCard
                          index={index}
                          messages={messages[type]}
                          isSalesMessage={item.staff_id || replyPermission == 0}
                          sender={item.real_sender?.trim()}
                          cardMessage={item?.subject == ' ' || item.subject?.length == 0
                            ? 'no subject'
                            : item.subject.trim()}
                          fullMessage={item.message}
                          date={item.created.split(' ')[0]}
                          messageType='text'
                        />
                      )}></FlatList>
                  )
                    :
                    communicationType == 'WhatsApp' && whatsappMessages[type]?.length > 0 ?
                      (
                        <FlatList
                          showsVerticalScrollIndicator={false}
                          data={whatsappMessages[type]}
                          style={styles.flatList}
                          keyboardShouldPersistTaps="handled"
                          renderItem={({ item, index }) =>
                          (
                            <MessageCard
                              index={index}
                              messages={whatsappMessages[type]}
                              isSalesMessage={!item.WaMes.dir}
                              sender={item.WaMes.dir ? `${lead.Client.first_name} ${lead.Client.last_name}` : lead.Staff.name}
                              cardMessage={item.WaMes.type == 'text' ? item.WaMes.text : 'Attachment'}
                              fullMessage={item.WaMes.type == 'text' ? item.WaMes.text : `${stagingUrl}/travel/whatsapp/get_media/${item.WaMes.media_id}/${lead.Request.id}`}
                              date={item.WaMes.created.split(' ')[0]}
                              messageType={item.WaMes.type}

                            />
                          )}
                          onEndReachedThreshold={0.1}
                          onEndReached={() => setOnScrollEnd(true)}
                          onMomentumScrollEnd={() => {
                            if (onScrollEnd) {
                              const newPageNumber = pageNumber + 1
                              setPageNumber(newPageNumber);
                              getWhatsAppConversation(newPageNumber)
                            }
                            setOnScrollEnd(false)

                          }}

                        >

                        </FlatList>
                      )
                      :
                      (
                        <View style={styles.noContentView}>
                          <Text style={styles.noContentText}>No Content Found</Text>
                        </View>
                      )}
              </>
              : null
          }
        </>
      </ScrollView>
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  return {
    systemUser: state.authReducer?.systemUser?.data,
    notifications: state.settingDataReducer?.notifications?.data,
  };
};

export default connect(mapStateToProps, null)(LeadDetails);

