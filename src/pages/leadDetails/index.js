import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  FlatList,
  Image,
  SafeAreaView,
  ImageBackground,
} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import {connect} from 'react-redux';
import Toast from 'react-native-toast-message';
import Modal from 'react-native-modal';
import GetRequestMessages from '../../apis/dashboard/getRequestMessages';
import ListFooterComponent from '../../components/listFooterComponent';
import getWhatsAppMessages from '../../apis/whatsapp/getMessages';
import LeadDetailsCard from '../../components/leadDetailsCard';
import MessageCard from '../../components/messageCard';
import AwesomeAlert from 'react-native-awesome-alerts';
import initializeTwilio from '../call/twilioHelper';
import Dropdown from '../../components/dropdown';
import Header from '../../components/header';
import Card from '../../components/card';
import {
  startZoomMeeting,
  sendZoomMeetingInvitation,
} from '../../apis/zoom/ZoomAPIs';
import {baseUrl} from '../../apis/baseUrl';
import {
  overdueColors,
  overdue_status_key,
  statusColor,
  topTabData,
  communicationTypeData,
} from '../../res/constants';
import {COLORS} from '../../res/colors';
import styles from './styles';

const LeadDetails = props => {
  const {navigation, route} = props;
  const {width, height} = Dimensions.get('window');
  const templateDisable = route.params.templateDisable;
  const smsMaxCount = route.params.smsMaxCount;
  const statuses = route.params?.statuses;
  const statusType = route.params?.type;
  const lead = route.params.lead;
  const staffID = lead?.Request?.staff_id;
  const [messages, setMessages] = useState([]);
  const [mainMessage, setMainMessage] = useState();
  const [smsModal, setSmsModal] = useState(false);
  const [smsType, setSmsType] = useState('');
  const [smsOpen, setSmsOpen] = useState(false);
  const [customLimitAlert, setCustomLimitAlert] = useState(false);
  const [whatsappMessages, setWhatsappMessages] = useState({all: []});
  const [pageNumber, setPageNumber] = useState(1);
  const [onScrollEnd, setOnScrollEnd] = useState(false);
  const [emailsLoading, setEmailsLoading] = useState(true);
  const [whatsAppLoading, setWhatsAppLoading] = useState(true);
  const [type, setType] = useState('all');
  const [communicationType, setCommunicationType] = useState('Email');
  const [latestMessage, setLatestMessage] = useState('');
  const isFocused = useIsFocused();
  const viewMessagesPermission =
    props.systemUser?.AccessPermissions['Lead Communications']?._read;
  const replyPermission =
    props.systemUser?.AccessPermissions['Lead Communications']?._create;
  let leadStatus = '';
  const assignPermission =
    props.systemUser.AccessPermissions['Assign Sales Leads']?._update;
  if (statuses)
    for (const key in statuses) {
      if (key == lead?.Request?.request_status_id)
        leadStatus = {name: statuses[key], key: key};
    }
  const notificationsCount =
    props.notifications?.requestNotifications?.length > 0
      ? props.notifications.requestNotifications?.filter(
          notify => notify?.StaffNotification.read == false,
        ).length
      : 0;

  useEffect(() => {
    if (!isFocused) return;

    getMessagesWithLatestIndication();
    setSmsType(null);
  }, [isFocused]);

  const filterRepliesByMobile = replies =>
    replies?.filter(item =>
      communicationType == 'Email'
        ? item.from_mobile == false || item.from_mobile == null
        : item.from_mobile == true || item.from_mobile == null,
    );

  const getEmailMessages = ({getLatestMessage}) =>
    new Promise((resolve, reject) => {
      setEmailsLoading(true);
      GetRequestMessages(lead?.Request?.id, props.systemUser.token)
        .then(response => {
          const replies = response?.RequestReply;
          setMessages(replies);
          setMainMessage(response.requestMainMessage);

          if (getLatestMessage) {
            const fromMobile = replies?.all?.filter(reply => reply.from_mobile);
            const fromEmail = replies?.all?.filter(reply => !reply.from_mobile);
            const latestEmail =
              fromEmail?.length > 0
                ? {date: fromEmail[0]?.created, type: 'Email'}
                : [];
            const latestMobile =
              fromMobile?.length > 0
                ? {date: fromMobile[0]?.created, type: 'Other'}
                : [];

            resolve([latestEmail, latestMobile]);
          } else resolve(true);
        })
        .catch(error => {
          console.error('GetRequestMessagesCall', error);
          reject(error);
        })
        .finally(() => setEmailsLoading(false));
    });

  const getWhatsAppConversation = (pageNumber, {getLatestMessage}) =>
    new Promise((resolve, reject) => {
      setWhatsAppLoading(true);
      const clientPhoneNumber = lead.Client.phone ?? '';
      getWhatsAppMessages(
        pageNumber,
        clientPhoneNumber,
        lead?.Request?.id,
        props.systemUser.token,
      )
        .then(response => {
          const allMessages =
            response.msg == 'client not found' ||
            response.msg == 'no conversations for this client'
              ? []
              : pageNumber > 1
              ? [...whatsappMessages?.all, ...response.msg]
              : response.msg;
          const clientReplies = allMessages.filter(
            item => item.WaMes.dir == true,
          );
          const salesReplies = allMessages.filter(
            item => item.WaMes.dir == false,
          );

          setWhatsappMessages({
            all: allMessages,
            client_replies: clientReplies,
            sales_replies: salesReplies,
          });

          if (getLatestMessage) {
            const latestMessage =
              allMessages.length > 0 && pageNumber == 1
                ? {date: allMessages[0]?.WaMes?.created, type: 'WhatsApp'}
                : [];
            resolve(latestMessage);
          } else resolve(true);
        })
        .catch(error => {
          console.error('getWhatsAppConversation Error', error);
          reject(error);
        })
        .finally(() => setWhatsAppLoading(false));
    });

  const getScreenName = () =>
    communicationType == 'WhatsApp' ? 'WhatsAppMessage' : 'Message';

  const getTopTabData = () =>
    communicationType == 'WhatsApp'
      ? topTabData.filter(item => item.type != 'bookmark')
      : topTabData;

  const handleZoomMeeting = () => {
    startZoomMeeting(lead.Staff.name, lead.Staff.system_mail)
      .then(joinUrl => {
        sendZoomMeetingInvitation(
          lead?.Request?.id,
          joinUrl,
          props.systemUser.token,
        );
      })
      .catch(error => {
        Toast.show({
          position: 'bottom',
          type: 'error',
          text1: 'Zoom Meeting Error',
          text2: error?.response?.data?.message,
        });
      });
  };

  const handleTwilioCall = async () => {
    try {
      const identity = lead.Staff.name;
      const clientPhoneNumber = lead.Client.phone;
      const {first_name, last_name} = lead.Client;
      const clientName = lead.Client.name ?? `${first_name} ${last_name}`;
      await initializeTwilio(identity);
      navigation.navigate('Call', {
        clientPhoneNumber,
        identity,
        clientName,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const getLatestDate = array =>
    array.reduce((a, b) => {
      return new Date(a.date) > new Date(b.date) ? a : b;
    });

  const getMessagesWithLatestIndication = () => {
    if (pageNumber > 1) {
      setPageNumber(1);
      setWhatsappMessages({all: []});
    }
    setMessages([]);
    setLatestMessage('');

    Promise.all([
      getWhatsAppConversation(1, {getLatestMessage: true}),
      getEmailMessages({getLatestMessage: true}),
    ])
      .then(values => {
        const [whatsApp, [email, other]] = values;
        const dates = [whatsApp, email, other].filter(item => item?.date);
        if (dates.length > 0) setLatestMessage(getLatestDate(dates).type);
      })
      .catch(error => console.log('allSettled error', error));
  };

  const handleLoadMore = () => {
    const newPageNumber = pageNumber + 1;
    setPageNumber(newPageNumber);
    getWhatsAppConversation(newPageNumber, {getLatestMessage: false});
  };

  const HeaderComponent = () => {
    return (
      <>
        <View style={styles.headerView}>
          <Text
            style={{
              ...styles.headerText,
              width: '50%',
            }}>
            Lead {lead?.Request?.id}
          </Text>

          {assignPermission == 1 ? (
            <TouchableOpacity
              style={styles.assignOpacity}
              onPress={() => {
                navigation.navigate('Assignments', {lead: lead});
              }}>
              <Image
                style={styles.assignImage}
                source={
                  staffID == null
                    ? require('../../../assets/images/assign.png')
                    : require('../../../assets/images/whiteDelegate.png')
                }></Image>
              <Text style={styles.text}>
                {staffID == null ? 'Assign' : 'Delegate'}
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>

        <LeadDetailsCard
          lead={lead}
          status={leadStatus ? leadStatus.name : lead?.RequestStatus?.title}
          statusColor={
            leadStatus
              ? statusColor.filter(item =>
                  item.id.includes(parseInt(leadStatus.key)),
                )[0]?.color
              : statusColor.filter(item =>
                  item.id.includes(parseInt(lead?.RequestStatus?.id)),
                )[0]?.color
          }
          overdue={
            overdue_status_key.filter(
              item => item.return == lead?.Request?.overdue_status_key,
            )[0]?.display ?? 'Missing Date'
          }
          overdueColor={
            lead?.Request?.overdue_status_key
              ? overdueColors.filter(
                  item => item.name == lead?.Request?.overdue_status_key,
                )[0].color
              : COLORS.orange
          }
          type={statusType}
        />

        {viewMessagesPermission == 1 ? (
          <>
            <View>
              <Text style={styles.headerText}>Communication</Text>

              {replyPermission == 1 ? (
                <View style={styles.actionButtonsRow}>
                  <TouchableOpacity
                    style={styles.newReplyOpacity}
                    onPress={() => {
                      navigation.navigate(getScreenName(), {lead: lead});
                    }}>
                    <Text style={styles.text}>New Reply</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    disabled={
                      lead.Client.phone == null || lead.Client.phone.length == 0
                    }
                    style={{
                      ...styles.newReplyOpacity,
                      backgroundColor:
                        lead.Client.phone == null ||
                        lead.Client.phone.length == 0
                          ? '#F5F5F5'
                          : COLORS.blue,
                    }}
                    onPress={() => {
                      setSmsModal(true);
                    }}>
                    <Text
                      style={{
                        ...styles.text,
                        color:
                          lead.Client.phone == null ||
                          lead.Client.phone.length == 0
                            ? 'rgba(0,0,0,0.2)'
                            : COLORS.white,
                      }}>
                      SMS
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.newReplyOpacity}
                    onPress={handleZoomMeeting}>
                    <Text style={styles.text}>Zoom</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    disabled={
                      lead.Client.phone == null || lead.Client.phone.length == 0
                    }
                    style={{
                      ...styles.newReplyOpacity,
                      backgroundColor:
                        lead.Client.phone == null ||
                        lead.Client.phone.length == 0
                          ? '#F5F5F5'
                          : COLORS.blue,
                    }}
                    onPress={handleTwilioCall}>
                    <Text
                      style={{
                        ...styles.text,
                        color:
                          lead.Client.phone == null ||
                          lead.Client.phone.length == 0
                            ? 'rgba(0,0,0,0.2)'
                            : COLORS.white,
                      }}>
                      Call
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : null}
            </View>

            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                ...styles.topTabList,
                width: communicationType == 'WhatsApp' ? width * 0.75 : '100%',
              }}
              scrollEnabled={false}
              data={getTopTabData()}
              renderItem={({item}) => (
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
          </>
        ) : null}
      </>
    );
  };

  const FooterComponent = () => {
    return (
      whatsAppLoading &&
      pageNumber > 1 && <ListFooterComponent viewStyles={styles.footerView} />
    );
  };

  const EmptyLoadingComponent = (messages, loading) => {
    return (
      <>
        {loading || !messages || (messages.length > 0 && !messages[type]) ? (
          <View style={styles.loadingView}>
            <ActivityIndicator color={COLORS.purple} />
          </View>
        ) : (
          <View style={styles.noContentView}>
            <Text style={styles.noContentText}>No Content Found</Text>
          </View>
        )}
      </>
    );
  };

  return (
    <SafeAreaView style={styles.mainView}>
      <AwesomeAlert
        show={customLimitAlert}
        showProgress={false}
        title="This request has reached the max limit for custom SMS"
        closeOnTouchOutside={true}
        closeOnHardwareBackPress={true}
        showConfirmButton={true}
        confirmText="Ok"
        confirmButtonColor={COLORS.purple}
        onConfirmPressed={() => {
          setCustomLimitAlert(false);
        }}
        contentStyle={styles.alertContent}
        confirmButtonStyle={styles.alertConfirmButton}
        confirmButtonTextStyle={styles.alertConfirmButtonText}
        onDismiss={() => setCustomLimitAlert(false)}
      />

      <Modal isVisible={smsModal} onBackdropPress={() => setSmsModal(false)}>
        <View style={styles.modalView}>
          <Dropdown
            placeholder="Choose SMS Type"
            open={smsOpen}
            value={smsType}
            items={[
              {label: 'Custom', value: 0},
              {label: 'Template', value: 1},
            ]}
            setOpen={setSmsOpen}
            setValue={setSmsType}
            multiple={false}
            style={{width: '100%', marginBottom: 5}}
            zIndex={1000}
          />

          <TouchableOpacity
            style={styles.chooseOpacity}
            onPress={() => {
              if (
                smsType == 0 &&
                lead?.Request?.custom_sms_count >= smsMaxCount
              )
                setCustomLimitAlert(true);
              else {
                navigation.navigate('SMS', {
                  lead: lead,
                  isCustom: smsType == 0,
                  templateDisable: templateDisable,
                });
              }
              setSmsModal(false);
            }}>
            <Text style={styles.chooseText}>Choose</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      <ImageBackground
        style={styles.imageBackground}
        source={require('../../../assets/images/rectangle.png')}>
        <Header
          leftIcon
          leftPress={() => {
            navigation.goBack();
          }}
          leftViewStyle={{bottom: 7}}
          centerText="Lead Details"
          centerViewStyle={{right: 10}}
          notifications
          notificationsCount={notificationsCount}
          notificationsPress={() => navigation.navigate('Notifications')}
          notificationsViewStyle={{
            left: notificationsCount > 0 ? width / 6 : width / 4.5,
            width: width / 8,
          }}
          mainViewStyle={{top: 15}}
        />
      </ImageBackground>

      {viewMessagesPermission == 1 ? (
        <View style={styles.cardsView}>
          {communicationTypeData.map(item => {
            return (
              <Card
                disabled={
                  (lead.Client.phone == null ||
                    lead.Client.phone?.length == 0) &&
                  item.type == 'WhatsApp'
                }
                count={item.type == latestMessage}
                mainViewStyles={{bottom: 0}}
                countStyles={styles.cardLatestMessageHint}
                color={
                  communicationType == item.type ? COLORS.blue : COLORS.black
                }
                text={item.type}
                onPress={() => {
                  setType('all'), setCommunicationType(item.type);
                }}
                image={
                  (lead.Client.phone == null ||
                    lead.Client.phone?.length == 0) &&
                  item.type == 'WhatsApp'
                    ? item?.dimmedImage
                    : item.image
                }
                cardStyles={styles.card}
                details={true}
              />
            );
          })}
        </View>
      ) : null}

      {communicationType == 'Email' || communicationType == 'Other' ? (
        <FlatList
          ListHeaderComponent={HeaderComponent()}
          ListEmptyComponent={EmptyLoadingComponent(messages, emailsLoading)}
          showsVerticalScrollIndicator={false}
          data={filterRepliesByMobile(
            messages[type]
              ? type == 'all' || type == 'client_replies'
                ? [
                    ...messages[type],
                    {
                      from_mobile: null,
                      subject: lead.RequestReply
                        ? lead.RequestReply[0]?.subject
                        : lead.Request.subject,
                      request_id: lead.Request.id,
                      message: mainMessage,
                      created: lead.Request.created,
                      real_sender: lead.Client.email,
                    },
                  ]
                : messages[type]
              : [],
          )}
          style={styles.flatList}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{paddingBottom: height / 10}}
          renderItem={({item, index}) => {
            return (
              <MessageCard
                index={index}
                messages={filterRepliesByMobile(
                  messages[type]
                    ? type == 'all' || type == 'client_replies'
                      ? [
                          ...messages[type],
                          {
                            from_mobile: null,
                            subject: lead.RequestReply
                              ? lead.RequestReply[0]?.subject
                              : lead.Request.subject,
                            request_id: lead.Request.id,
                            message: mainMessage,
                            created: lead.Request.created,
                            real_sender: lead.Client.email,
                          },
                        ]
                      : messages[type]
                    : [],
                )}
                isSalesMessage={item.staff_id || replyPermission == 0}
                subject={
                  item?.subject == ' ' || item.subject?.length == 0
                    ? 'no subject'
                    : item.subject?.trim()
                }
                fullMessage={item.message}
                date={item.created.split(' ')[0]}
                messageType="text"
                getScreenName={getScreenName}
                lead={lead}
              />
            );
          }}></FlatList>
      ) : communicationType == 'WhatsApp' ? (
        <FlatList
          ListHeaderComponent={HeaderComponent()}
          ListEmptyComponent={EmptyLoadingComponent(
            whatsappMessages,
            whatsAppLoading,
          )}
          showsVerticalScrollIndicator={false}
          data={whatsappMessages[type]}
          style={styles.flatList}
          contentContainerStyle={{paddingBottom: 10}}
          keyboardShouldPersistTaps="handled"
          renderItem={({item, index}) => (
            <MessageCard
              index={index}
              messages={whatsappMessages[type]}
              isSalesMessage={!item.WaMes.dir}
              subject={
                item.WaMes.error_title
                  ? item.WaMes.status + ` - ${item.WaMes.error_title}`
                  : item.WaMes.status ?? item.WaMes.text
              }
              status={item.WaMes.status}
              error={item.WaMes.error_title}
              fullMessage={
                item.WaMes.type == 'text' || item.WaMes.type == 'template'
                  ? item.WaMes.text
                  : `${baseUrl}/travel/whatsapp/get_media/${item.WaMes.media_id}/${lead?.Request?.id}`
              }
              date={item.WaMes.created.split(' ')[0]}
              messageType={item.WaMes.type}
              getScreenName={getScreenName}
              lead={lead}
            />
          )}
          onEndReachedThreshold={0.1}
          onEndReached={() => setOnScrollEnd(true)}
          onMomentumScrollEnd={() => {
            onScrollEnd && handleLoadMore();
            setOnScrollEnd(false);
          }}
          ListFooterComponent={FooterComponent()}></FlatList>
      ) : null}
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  return {
    systemUser: state.authReducer?.systemUser?.data,
    notifications: state.settingDataReducer?.notifications?.data,
  };
};

export default connect(mapStateToProps, null)(React.memo(LeadDetails));
