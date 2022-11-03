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
  TextInput,
  ScrollView,
  Modal as NativeModal,
  Platform,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import VideoPlayer from 'react-native-video-player';
import {useIsFocused} from '@react-navigation/native';
import {GiftedChat} from 'react-native-gifted-chat';
import Toast from 'react-native-toast-message';
import Modal from 'react-native-modal';
import {connect} from 'react-redux';
import GetRequestMessages from '../../apis/dashboard/getRequestMessages';
import GetRequestDetails from '../../apis/dashboard/getRequestDetails';
import {EmptyLoading} from '../../components/leadDetailsEmptyLoading';
import LeadDetailsHeader from '../../components/leadDetailsHeader';
import getWhatsAppMessages from '../../apis/whatsapp/getMessages';
import MessageCard from '../../components/messageCard';
import AwesomeAlert from 'react-native-awesome-alerts';
import Dropdown from '../../components/dropdown';
import Header from '../../components/header';
import Card from '../../components/card';
import {SendWhatsAppTemplate} from '../../apis/whatsapp/sendTemplate';
import {SendWhatsAppMessage} from '../../apis/whatsapp/sendMessage';
import GetTemplates from '../../apis/whatsapp/getTemplates';
import {baseUrl} from '../../apis/baseUrl';
import {communicationTypeData} from '../../res/constants';
import {
  checkSensitiveData,
  getLatestDate,
  getScreenName,
} from '../../res/Methods';
import {COLORS} from '../../res/colors';
import styles from './styles';
import LoadingView from '../../components/loadingView';

const LeadDetails = props => {
  const {navigation, route} = props;
  const {width, height} = Dimensions.get('window');
  const requestID = route.params.requestID;
  const statusType = route.params?.type;
  const [lead, setLead] = useState(null);
  const [smsMaxCount, setSmsMaxCount] = useState();
  const [templateDisable, setTemplateDisable] = useState();
  const [statuses, setStatuses] = useState();
  const [messages, setMessages] = useState([]);
  const [mainMessage, setMainMessage] = useState();
  const [smsModal, setSmsModal] = useState(false);
  const [smsType, setSmsType] = useState('');
  const [smsOpen, setSmsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [customLimitAlert, setCustomLimitAlert] = useState(false);
  const [whatsappModal, setWhatsappModal] = useState(false);
  const [templateValue, setTemplateValue] = useState('');
  const [templates, setTemplates] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [videoVisible, setVideoVisible] = useState(false);
  const [videoURL, setVideoURL] = useState('');
  const [videoLoading, setVideoLoading] = useState(false);
  const [templateOpen, setTemplateOpen] = useState(false);
  const [whatsappText, setWhatsappText] = useState('');
  const [whatsappMessages, setWhatsappMessages] = useState([]);
  const [emailsLoading, setEmailsLoading] = useState(true);
  const [type, setType] = useState('all');
  const [communicationType, setCommunicationType] = useState('Email');
  const [latestMessage, setLatestMessage] = useState('');
  const isFocused = useIsFocused();
  const viewMessagesPermission =
    props.systemUser?.AccessPermissions['Lead Communications']?._read;
  const replyPermission =
    props.systemUser?.AccessPermissions['Lead Communications']?._create;
  const notificationsCount =
    props.notifications?.requestNotifications?.length > 0
      ? props.notifications.requestNotifications?.filter(
          notify => notify?.StaffNotification.read == false,
        ).length
      : 0;
  const {first_name, last_name} = lead?.Client ?? {};
  const clientName = lead?.Client.name ?? `${first_name} ${last_name}`;

  useEffect(() => {
    GetRequestDetails(requestID, props.systemUser.token).then(response => {
      setLead(response.requests[0]);
      setSmsMaxCount(response.max_sms_count);
      setTemplateDisable(response.sms_disabled_template);
      setStatuses(response.statuses);
    });
  }, []);

  useEffect(() => {
    if (!isFocused) return;

    getMessagesWithLatestIndication();
    setSmsType(null);

    GetTemplates(props.systemUser.token)
      .then(data => {
        setTemplates([{value: 0, label: 'Choose Template'}, ...data?.msg]);
      })
      .catch(error => console.error('GetTemplates Whatsapp', error));
  }, [isFocused, lead]);

  const filterRepliesByMobile = replies =>
    replies?.filter(item =>
      communicationType == 'Email'
        ? item.from_mobile == false || item.from_mobile == null
        : item.from_mobile == true || item.from_mobile == null,
    );

  const onSend = () => {
    if (whatsappText?.text?.trim()?.length > 0) {
      if (checkSensitiveData(whatsappText.text) && !selectedTemplate) {
        console.log('No Template');
        callSendWhatsAppMessage();
        setWhatsappText('');
        setWhatsappMessages(previousMessages =>
          GiftedChat.append(previousMessages, whatsappText),
        );
      } else if (checkSensitiveData(whatsappText.text) && selectedTemplate) {
        console.log('Template');
        callSendWhatsAppTemplate();
        setWhatsappText('');
        setWhatsappMessages(previousMessages =>
          GiftedChat.append(previousMessages, whatsappText),
        );
      }
    }
  };

  const getEmailMessages = ({getLatestMessage}) =>
    new Promise((resolve, reject) => {
      setEmailsLoading(true);
      GetRequestMessages(lead?.Request?.id, props.systemUser.token)
        .then(response => {
          const replies = response?.RequestReply;
          setMessages(replies);
          setMainMessage(response?.requestMainMessage);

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

  const getWhatsAppConversation = getLatestMessage =>
    new Promise((resolve, reject) => {
      console.log(currentPage, 'PAGE');
      const clientPhoneNumber = lead?.Client.phone ?? '';
      getWhatsAppMessages(
        currentPage,
        clientPhoneNumber,
        lead?.Request?.id,
        props.systemUser.token,
      )
        .then(response => {
          const formatResponse =
            response.msg == 'client not found' ||
            response.msg == 'no conversations for this client'
              ? []
              : response.msg?.map(item => {
                  const mainFormat = {
                    _id: item.WaMes.id,
                    createdAt: item.WaMes.created,
                    user: {
                      _id: item.WaMes.dir == true ? 2 : 1,
                      name:
                        item.WaMes.dir == true ? clientName : lead?.Staff.name,
                      avatar:
                        item.WaMes.dir == true ? lead?.Client.profile_url : '',
                    },
                    sent:
                      item.WaMes.status == 'sent' && item.WaMes.dir == false
                        ? true
                        : null,
                    received:
                      item.WaMes.status == 'delivered' &&
                      item.WaMes.dir == false
                        ? true
                        : null,
                    read:
                      item.WaMes.status == 'read' && item.WaMes.dir == false
                        ? true
                        : null,
                    pending:
                      (!item.WaMes.status || item.WaMes.status == 'failed') &&
                      item.WaMes.dir == false
                        ? true
                        : null,
                  };
                  if (item.WaMes?.type == 'image')
                    return {
                      ...mainFormat,
                      text: item.WaMes.media_caption,
                      image: `${baseUrl}/travel/whatsapp/get_media/${item.WaMes.media_id}/${lead?.Request?.id}`,
                    };
                  else if (item.WaMes?.type == 'video')
                    return {
                      ...mainFormat,
                      text: item.WaMes.media_caption,
                      video: `${baseUrl}/travel/whatsapp/get_media/${item.WaMes.media_id}/${lead?.Request?.id}`,
                      videoType: item.WaMes?.media_mime_type?.split('/')[1],
                    };
                  else
                    return {
                      ...mainFormat,
                      text: item.WaMes.text,
                    };
                });

          const allMessages =
            currentPage > 1
              ? [...whatsappMessages, ...formatResponse]
              : formatResponse;

          setTotalPages(response.pages);
          setWhatsappMessages(allMessages);

          if (getLatestMessage) {
            const latestMessage =
              allMessages.length > 0 && currentPage == 1
                ? {date: allMessages[0]?.WaMes?.created, type: 'WhatsApp'}
                : [];
            resolve(latestMessage);
          } else resolve(true);
        })
        .catch(error => {
          console.error('getWhatsAppConversation Error', error);
          reject(error);
        });
    });

  const callSendWhatsAppMessage = () => {
    const clientPhoneNumber = lead?.Client?.phone;
    SendWhatsAppMessage(
      clientPhoneNumber,
      whatsappText?.text,
      lead?.Request?.id,
      props.systemUser.token,
    )
      .then(() => {
        setSelectedTemplate(null);
        getWhatsAppConversation(false);
      })
      .catch(error => {
        Toast.show({
          position: 'bottom',
          bottomOffset: styles.toastOffset,
          type: 'error',
          text1: 'WhatsApp Message',
          text2: error?.message,
        });
        console.error('WHATSAPP Error: ', error?.response, error);
      });
  };

  const callSendWhatsAppTemplate = () => {
    const clientPhoneNumber = lead?.Client?.phone;
    const filtered = templates?.filter(
      temp => temp?.WaTemplate?.id == selectedTemplate,
    )[0];
    SendWhatsAppTemplate(
      filtered?.WaTemplate?.template_name,
      clientPhoneNumber,
      lead?.Request?.id,
      whatsappText?.text,
      lead?.Client?.name,
      lead?.Staff?.name,
      props.systemUser.token,
    )
      .then(() => {
        setSelectedTemplate(null);
        getWhatsAppConversation(false);
      })
      .catch(error => {
        Toast.show({
          position: 'bottom',
          bottomOffset: styles.toastOffset,
          type: 'error',
          text1: 'WhatsApp Message',
          text2: error?.message,
        });
        console.error('WHATSAPP Template Error: ', error, error?.response);
      });
  };

  const getMessagesWithLatestIndication = () => {
    if (currentPage > 1) {
      setCurrentPage(1);
      setWhatsappMessages({all: []});
    }
    setMessages([]);
    setLatestMessage('');

    Promise.all([
      getWhatsAppConversation(true),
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
    console.log('handleLoadMore');
    setCurrentPage(currentPage + 1);
    getWhatsAppConversation(false);
  };

  const closeVideoModal = () => {
    setVideoLoading(false);
    setVideoVisible(false);
  };

  return (
    <>
      <ImageBackground
        resizeMode="stretch"
        style={styles.imageBackground}
        source={require('../../../assets/images/menuRectangle.png')}>
        <Header
          leftIcon
          leftPress={() => {
            if (navigation.canGoBack()) navigation.goBack();
            else navigation.navigate('DashboardStack', {screen: 'Dashboard'});
          }}
          centerText="Lead Details"
          centerViewStyle={{right: 10}}
          notifications
          notificationsCount={notificationsCount}
          notificationsPress={() => navigation.navigate('Notifications')}
          notificationsViewStyle={{
            left: notificationsCount > 0 ? width / 6 : width / 4.5,
            width: width / 8,
          }}
          mainViewStyle={{
            top: Platform.OS == 'ios' ? height / 24 : height / 45,
          }}
        />
      </ImageBackground>

      {lead ? (
        <>
          <KeyboardAwareScrollView
            enableOnAndroid={false}
            keyboardDismissMode="on-drag"
            showsVerticalScrollIndicator={false}
            scrollEnabled={communicationType == 'WhatsApp' ? false : true}
            style={styles.mainView}>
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

            <Modal
              isVisible={whatsappModal}
              onBackdropPress={() => setWhatsappModal(false)}>
              <View style={styles.modalView}>
                <Dropdown
                  placeholder="Choose Template"
                  open={templateOpen}
                  value={selectedTemplate}
                  items={
                    templates?.map(item => {
                      if (item.value == 0)
                        return {
                          label: item?.label,
                          value: item?.value,
                        };
                      else
                        return {
                          label: `${item?.WaTemplate?.title}`,
                          value: item?.WaTemplate?.id,
                        };
                    }) ?? []
                  }
                  onSelectItem={selectedItem => {
                    if (selectedItem.value == 0) {
                      setSelectedTemplate(null);
                      setTemplateValue('');
                    } else {
                      setSelectedTemplate(selectedItem);
                      const filtered = templates?.filter(
                        temp => temp?.WaTemplate?.id == selectedItem?.value,
                      )[0];
                      if (filtered?.WaTemplate?.has_body == false)
                        setTemplateValue(
                          filtered?.WaTemplate?.body
                            ?.replace('{{1}}', lead?.Client?.name)
                            ?.replace('{{2}}', lead?.Staff?.name),
                        );
                      else setTemplateValue('');
                    }
                  }}
                  setOpen={setTemplateOpen}
                  setValue={setSelectedTemplate}
                  multiple={false}
                  style={{width: '100%', marginBottom: 5}}
                  zIndex={1000}
                />

                <TouchableOpacity
                  style={styles.chooseOpacity}
                  onPress={() => {
                    setWhatsappText({
                      _id: (parseInt(whatsappMessages[0]?._id) + 1).toString(),
                      createdAt: new Date(),
                      text: templateValue,
                      user: {_id: 1, avatar: '', name: lead?.Staff?.name},
                    });
                    setWhatsappModal(false);
                  }}>
                  <Text style={styles.chooseText}>Choose</Text>
                </TouchableOpacity>
              </View>
            </Modal>

            <Modal
              isVisible={smsModal}
              onBackdropPress={() => setSmsModal(false)}>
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

            <NativeModal
              visible={videoVisible}
              transparent
              onRequestClose={closeVideoModal}>
              <SafeAreaView style={styles.imageViewModal}>
                <SafeAreaView
                  style={{
                    ...styles.imageViewSafeArea,
                    justifyContent: 'center',
                  }}>
                  <TouchableOpacity
                    style={styles.imageViewOpacity}
                    onPress={closeVideoModal}>
                    <Image
                      style={styles.imageViewImage}
                      source={require('../../../assets/images/hide.png')}
                    />
                  </TouchableOpacity>

                  <View style={styles.videoViewImage}>
                    {videoLoading ? (
                      <ActivityIndicator
                        color={COLORS.white}
                        style={{top: height / 7, zIndex: 1}}
                      />
                    ) : null}
                    <VideoPlayer
                      onLoadStart={() => {
                        setVideoLoading(true);
                      }}
                      onLoad={() => {
                        setVideoLoading(false);
                      }}
                      showDuration
                      autoplay={false}
                      video={{
                        uri: videoURL,
                      }}
                      style={{borderRadius: 10, zIndex: 0}}
                    />
                  </View>
                </SafeAreaView>
              </SafeAreaView>
            </NativeModal>

            {viewMessagesPermission == 1 ? (
              <View
                style={{
                  ...styles.cardsView,
                  marginBottom: communicationType == 'Email' ? 20 : 0,
                }}>
                {communicationTypeData.map(item => {
                  return (
                    <Card
                      disabled={
                        (lead?.Client?.phone == null ||
                          lead?.Client?.phone?.length == 0) &&
                        item.type == 'WhatsApp'
                      }
                      count={item.type == latestMessage}
                      mainViewStyles={{bottom: 0}}
                      countStyles={styles.cardLatestMessageHint}
                      color={
                        communicationType == item.type
                          ? COLORS.blue
                          : COLORS.black
                      }
                      text={item.type}
                      onPress={() => {
                        setType('all');
                        setCommunicationType(item.type);
                        if (communicationType == 'WhatsApp') {
                          getWhatsAppConversation(false);
                          setSelectedTemplate(null);
                        }
                      }}
                      image={
                        (lead?.Client?.phone == null ||
                          lead?.Client?.phone?.length == 0) &&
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
                ListHeaderComponent={
                  <LeadDetailsHeader
                    communicationType={communicationType}
                    lead={lead}
                    statuses={statuses}
                    statusType={statusType}
                    smsPress={() => {
                      setSmsModal(true);
                    }}
                    tobTabPress={type => setType(type)}
                    type={type}
                    navigation={navigation}
                  />
                }
                ListEmptyComponent={EmptyLoading(
                  communicationType,
                  messages,
                  emailsLoading,
                )}
                showsVerticalScrollIndicator={false}
                data={filterRepliesByMobile(
                  messages[type]
                    ? type == 'all' || type == 'client_replies'
                      ? [
                          ...messages[type],
                          {
                            from_mobile: null,
                            subject: lead?.RequestReply
                              ? lead?.RequestReply[0]?.subject
                              : lead?.Request?.subject,
                            request_id: lead?.Request?.id,
                            message: mainMessage,
                            created: lead?.Request?.created,
                            real_sender: lead?.Client?.email,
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
                                  subject: lead?.RequestReply
                                    ? lead?.RequestReply[0]?.subject
                                    : lead?.Request.subject,
                                  request_id: lead?.Request.id,
                                  message: mainMessage,
                                  created: lead?.Request.created,
                                  real_sender: lead?.Client.email,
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
                      getScreenName={getScreenName(communicationType)}
                      lead={lead}
                    />
                  );
                }}></FlatList>
            ) : communicationType == 'WhatsApp' ? (
              <GiftedChat
                messages={whatsappMessages}
                onSend={messages => onSend(messages)}
                user={{
                  _id: 1,
                  name: lead?.Staff?.name,
                  avatar: '',
                }}
                renderUsernameOnMessage={true}
                messagesContainerStyle={styles.messageContainer}
                minInputToolbarHeight={60}
                loadEarlier={currentPage < totalPages}
                isLoadingEarlier={currentPage < totalPages}
                listViewProps={{
                  style: styles.listView,
                  showsVerticalScrollIndicator: false,
                  onEndReachedThreshold: 0.1,
                  onMomentumScrollEnd: () => {
                    currentPage <= totalPages ? handleLoadMore() : null;
                  },
                }}
                renderLoading={() => (
                  <ActivityIndicator
                    style={{marginTop: height / 4.2}}
                    size="large"
                    color={COLORS.purple}
                  />
                )}
                renderLoadEarlier={() => (
                  <ActivityIndicator
                    style={{marginBottom: 15}}
                    color={COLORS.purple}
                  />
                )}
                renderComposer={() => (
                  // <View
                  //   style={{
                  //     marginBottom: Platform.OS == 'ios' ? 40 : 50,
                  //     backgroundColor: 'yellow',
                  //   }}>
                  <View style={styles.composerView}>
                    {selectedTemplate &&
                    templates?.filter(
                      temp => temp?.WaTemplate?.id == selectedTemplate,
                    )[0]?.WaTemplate?.has_body == false ? (
                      <ScrollView
                        contentContainerStyle={{paddingBottom: 10}}
                        showsVerticalScrollIndicator={false}
                        style={styles.composerScrollView}>
                        <Text>{whatsappText?.text}</Text>
                      </ScrollView>
                    ) : (
                      <TextInput
                        style={styles.composerTextInput}
                        placeholder="Enter Your Message"
                        multiline
                        value={whatsappText?.text}
                        onChangeText={txt => {
                          setWhatsappText({
                            _id: (
                              parseInt(whatsappMessages[0]?._id) + 1
                            ).toString(),
                            createdAt: new Date(),
                            text: txt,
                            user: {_id: 1, avatar: '', name: lead?.Staff?.name},
                          });
                        }}
                      />
                    )}

                    <View style={styles.composerButtonsView}>
                      <TouchableOpacity
                        style={styles.composerOpacity}
                        onPress={() => setWhatsappModal(true)}
                        hitSlop={{top: 20, bottom: 20, left: 20, right: 20}}>
                        <Image
                          style={styles.composerButtonImage}
                          source={require('../../../assets/images/layout.png')}></Image>
                      </TouchableOpacity>

                      {whatsappText?.text?.trim()?.length > 0 ? (
                        <TouchableOpacity
                          onPress={onSend}
                          style={styles.composerOpacity}>
                          <Image
                            style={styles.composerButtonImage}
                            source={require('../../../assets/images/send.png')}></Image>
                        </TouchableOpacity>
                      ) : (
                        <TouchableOpacity
                          disabled={true}
                          style={styles.composerOpacity}>
                          <Image
                            style={styles.composerButtonImage}
                            source={require('../../../assets/images/dimmedSend.png')}></Image>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                  // </View>
                )}
                renderTicks={message => {
                  return message.pending == true ? (
                    <AntDesign
                      name={'clockcircleo'}
                      size={11}
                      style={{paddingRight: 5}}
                      color={COLORS.white}
                    />
                  ) : message.read == true ? (
                    <Ionicons
                      name={'checkmark-done'}
                      size={16}
                      style={{paddingRight: 5}}
                      color={COLORS.black}
                    />
                  ) : message.received || message.sent ? (
                    <Ionicons
                      name={message.received ? 'checkmark-done' : 'checkmark'}
                      size={16}
                      style={{paddingRight: 5}}
                      color={COLORS.white}
                    />
                  ) : null;
                }}
                renderMessageVideo={messages => {
                  return (
                    <TouchableOpacity
                      onPress={() => {
                        if (Platform.OS == 'ios') {
                          setVideoURL(
                            `${messages.currentMessage.video}.${messages.currentMessage.videoType}`,
                          );
                        } else {
                          setVideoURL(messages.currentMessage.video);
                        }
                        setVideoVisible(true);
                      }}
                      style={styles.videoOpacity}>
                      <Image
                        source={{
                          uri: `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToKQNjs3EoTANQ57I-jdn5U6ZiNxjydRnfL1ye23GtMlKot0a4L-j0jsFxv0EHckArcDs&usqp=CAU`,
                        }}
                        style={styles.videoImage}></Image>
                    </TouchableOpacity>
                  );
                }}
              />
            ) : null}
          </KeyboardAwareScrollView>
        </>
      ) : (
        <LoadingView />
      )}
    </>
  );
};

const mapStateToProps = state => {
  return {
    systemUser: state.authReducer?.systemUser?.data,
    notifications: state.settingDataReducer?.notifications?.data,
  };
};

export default connect(mapStateToProps, null)(React.memo(LeadDetails));
