import React, {useEffect, useState,useCallback
} from 'react';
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
  Alert,
} from 'react-native';
import DocumentPicker from 'react-native-document-picker'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import VideoPlayer from 'react-native-video-player';
import {useIsFocused} from '@react-navigation/native';
import {GiftedChat} from 'react-native-gifted-chat';
import Toast from 'react-native-toast-message';
import Modal from 'react-native-modal';
import {connect} from 'react-redux';
import GetRequestMessages from '../../apis/dashboard/getRequestMessages';
import getWhatsAppMessages from '../../apis/whatsapp/getMessages';
import uploadImageFromGallery from '../../../helpers/Image/uploadImageFromGalleryHelper'
import uploadFileFromPhone from '../../../helpers/File/uploadFileFromPhone'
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
import {SendWhatsAppTemplate} from '../../apis/whatsapp/sendTemplate';
import {SendWhatsAppMessage} from '../../apis/whatsapp/sendMessage';
import GetTemplates from '../../apis/whatsapp/getTemplates';
import {baseUrl} from '../../apis/baseUrl';
import {
  overdueColors,
  overdue_status_key,
  statusColor,
  topTabData,
  communicationTypeData,
} from '../../res/constants';
import {hideUserData} from '../../res/Methods';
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
  const [attachmentModal, setAttachmentModal] = useState(false);
  const [scrollEnd, setScrollEnd] = useState(false);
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
  const {first_name, last_name} = lead.Client;
  const clientName = lead.Client.name ?? `${first_name} ${last_name}`;

  useEffect(() => {
    if (!isFocused) return;

    getMessagesWithLatestIndication();
    setSmsType(null);

    GetTemplates(props.systemUser.token)
      .then(data => {
        setTemplates([{value: 0, label: 'Choose Template'}, ...data?.msg]);
      })
      .catch(error => console.error('GetTemplates Whatsapp', error));
  }, [isFocused]);



  const filterRepliesByMobile = replies =>
    replies?.filter(item =>
      communicationType == 'Email'
        ? item.from_mobile == false || item.from_mobile == null
        : item.from_mobile == true || item.from_mobile == null,
    );

  const checkSensitiveData = message => {
    let sensitiveData = hideUserData(message);
    if (sensitiveData !== message) {
      Toast.show({
        position: 'bottom',
        bottomOffset: 20,
        type: 'error',
        text1: 'Sensitive Data',
        text2: 'Please remove any phone or email from message',
      });
      return false;
    } else {
      return true;
    }
  };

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

  const getWhatsAppConversation = getLatestMessage =>
    new Promise((resolve, reject) => {
      console.log(currentPage, 'PAGE');
      const clientPhoneNumber = lead.Client.phone ?? '';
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
                        item.WaMes.dir == true ? clientName : lead.Staff.name,
                      avatar:
                        item.WaMes.dir == true ? lead.Client.profile_url : '',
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
                      videoType:item.WaMes?.media_mime_type?.split("/")[1]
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
    const clientPhoneNumber = lead.Client.phone;
    SendWhatsAppMessage(
      clientPhoneNumber,
      whatsappText?.text,
      lead.Request.id,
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
    const clientPhoneNumber = lead.Client.phone;
    const filtered = templates?.filter(
      temp => temp?.WaTemplate?.id == selectedTemplate,
    )[0];
    SendWhatsAppTemplate(
      filtered?.WaTemplate?.template_name,
      clientPhoneNumber,
      lead.Request.id,
      whatsappText?.text,
      lead.Client.name,
      lead.Staff.name,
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

  const HeaderComponent = () => {
    return (
      <>
        {communicationType == 'Email' ? (
          <View>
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
          </View>
        ) : null}

        {viewMessagesPermission == 1 ? (
          <>
            {communicationType != 'WhatsApp' ? (
              <>
                {communicationType != 'Other' ? (
                  <Text style={styles.headerText}>Communication</Text>
                ) : null}

                {replyPermission == 1 ? (
                  <View
                    style={{
                      ...styles.actionButtonsRow,
                      width:
                        communicationType != 'WhatsApp'
                          ? width * 0.95
                          : width * 0.7,
                    }}>
                    {communicationType != 'WhatsApp' ? (
                      <TouchableOpacity
                        style={styles.newReplyOpacity}
                        onPress={() => {
                          navigation.navigate(getScreenName(), {lead: lead});
                        }}>
                        <Text style={styles.text}>New Reply</Text>
                      </TouchableOpacity>
                    ) : null}

                    <TouchableOpacity
                      disabled={
                        lead.Client.phone == null ||
                        lead.Client.phone.length == 0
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
                        lead.Client.phone == null ||
                        lead.Client.phone.length == 0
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
              </>
            ) : null}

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

  const EmptyLoadingComponent = (messages, loading) => {
    return (
      <>
        {loading || !messages || (messages.length > 0 && !messages[type]) ? (
          <View style={styles.loadingView}>
            <ActivityIndicator
              style={{
                marginTop:
                  communicationType == 'Email' ? height / 12 : height / 4,
              }}
              color={COLORS.purple}
            />
          </View>
        ) : (
          <View style={styles.noContentView}>
            <Text
              style={{
                ...styles.noContentText,
                marginTop:
                  communicationType == 'Email' ? height / 12 : height / 4,
              }}>
              No Content Found
            </Text>
          </View>
        )}
      </>
    );
  };

  const handleDocumentSelection = useCallback(async () => {
    try {
      const response = await DocumentPicker.pick({
        presentationStyle: 'fullScreen',
      });
      console.log("response",response);
    } catch (err) {
      console.warn(err);
    }
  }, []);


  return (
    <>
     <ImageBackground
        style={styles.imageBackground}
        source={require('../../../assets/images/menuRectangle.png')}>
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
          mainViewStyle={{top:height/24}}
        />
      </ImageBackground>
    <KeyboardAwareScrollView 
      keyboardDismissMode='on-drag'
      style={styles.mainView}
      >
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
        isVisible={attachmentModal}
        onBackdropPress={() => setAttachmentModal(false)}>
        <View style={styles.uploadAttachments}>
          <View>

            <TouchableOpacity onPress={ () => uploadImageFromGallery().then(image => {
              console.log("image response",image)
              setAttachmentModal(false)
            }).catch((err)=>{
              console.error("error",err);
            })
            } style={styles.row_View}>
              <Image style={{...styles.iconStyle,width:22,height:22}} source={require('../../../assets/images/image.png')}/>
              <Text style={styles.attachment_Txt}>Photo</Text>
            </TouchableOpacity>
            <View style={styles.seperator}/>
            <TouchableOpacity onPress={() => handleDocumentSelection()} style={styles.row_View}>
              <Image style={styles.iconStyle} source={require('../../../assets/images/google-docs.png')}/>
              <Text style={styles.attachment_Txt}>Document</Text>
            </TouchableOpacity>

          </View>
        </View>
        <TouchableOpacity onPress={()=>setAttachmentModal(!attachmentModal)} style={styles.cancel_Btn}>
            <Text style={styles.attachment_Cancel_Txt}>Cancel</Text>
        </TouchableOpacity>
      </Modal>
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
                      ?.replace('{{1}}', lead.Client.name)
                      ?.replace('{{2}}', lead.Staff.name),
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
                user: {_id: 1, avatar: '', name: lead.Staff.name},
              });
              setWhatsappModal(false);
            }}>
            <Text style={styles.chooseText}>Choose</Text>
          </TouchableOpacity>
        </View>
      </Modal>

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
                  style={{top: height/7,zIndex:1}}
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
                style={{borderRadius: 10,zIndex:0}}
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
                  setType('all');
                  setCommunicationType(item.type);
                  if (communicationType == 'WhatsApp') {
                    getWhatsAppConversation(false);
                    setSelectedTemplate(null);
                  }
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
        <GiftedChat
          messages={whatsappMessages}
          onSend={messages => onSend(messages)}
          user={{
            _id: 1,
            name: lead.Staff.name,
            avatar: '',
          }}
          renderUsernameOnMessage={true}
          messagesContainerStyle={{height:height/1.5}}
          minInputToolbarHeight={60}
          loadEarlier={scrollEnd && currentPage <= totalPages}
          isLoadingEarlier={scrollEnd && currentPage <= totalPages}
          listViewProps={{
            style:{bottom:Platform.OS=="ios"&& height/25,paddingTop:10},
            showsVerticalScrollIndicator: false,
            onEndReached: () => setScrollEnd(true),
            onEndReachedThreshold: 0.1,
            onMomentumScrollEnd: () => {
              scrollEnd && currentPage <= totalPages ? handleLoadMore() : null;
              setScrollEnd(false);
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
            <View style={{marginBottom:40,backgroundColor:"red"}}>
            <View
              style={{
                flexDirection: 'row',
                width: width,
                alignItems: 'center',
                position:"absolute",
                top:0,     
                justifyContent:'space-between',
              }}>
              {selectedTemplate &&
              templates?.filter(
                temp => temp?.WaTemplate?.id == selectedTemplate,
              )[0]?.WaTemplate?.has_body == false ? (
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  style={{padding: 5, minHeight: 50, maxHeight: 65}}
                  contentContainerStyle={{paddingBottom: 10}}>
                  <Text>
                    {whatsappText?.text}
                  </Text>
                </ScrollView>
              ) : (
                <TextInput
                  autoComplete='off'
                  style={{
                    width: '70%',
                    color: COLORS.black,
                    margin: 0,
                    borderWidth: 0,
                    minHeight: 50,
                    maxHeight: 65,
                    top:10,
                    left:10,
                  }}
                  placeholder="Enter Your Message"
                  multiline
                  value={whatsappText?.text}
                  onChangeText={txt => {
                    setWhatsappText({
                      _id: (parseInt(whatsappMessages[0]?._id) + 1).toString(),
                      createdAt: new Date(),
                      text: txt,
                      user: {_id: 1, avatar: '', name: lead.Staff.name},
                    });
                  }}
                />
              )}

          <View style={{width:'30%',alignItems:'center',flexDirection:'row'}}>
              <TouchableOpacity
                style={{ width:'25%',alignItems: 'center'}}
                onPress={()=>setAttachmentModal(!attachmentModal)}
                // hitSlop={{top: 20, bottom: 20, left: 20, right: 20}}
                >
                <Image
                  style={{width: 25, height: 25, resizeMode: 'contain'}}
                  source={require('../../../assets/images/attachment.png')}></Image>
              </TouchableOpacity>

              <TouchableOpacity
                style={{ width:'30%',alignItems: 'center'}}
                onPress={() => setWhatsappModal(true)}
                // hitSlop={{top: 20, bottom: 20, left: 20, right: 20}}
                >
                <Image
                  style={{width: 20, height: 20, resizeMode: 'contain'}}
                  source={require('../../../assets/images/layout.png')}></Image>
              </TouchableOpacity>

              {whatsappText?.text?.trim()?.length > 0 ? (
                <TouchableOpacity
                  onPress={onSend}
                  style={{
                    width: '35%',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <Image
                    style={{width: 25, height: 25}}
                    source={require('../../../assets/images/send.png')}></Image>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  disabled={true}
                  style={{
                    width: '35%',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <Image
                    style={{width: 25, height: 25}}
                    source={require('../../../assets/images/dimmedSend.png')}></Image>
                </TouchableOpacity>
              )}
              </View>
            </View>
            </View>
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
                  if(Platform.OS=="ios"){
                    setVideoURL(`${messages.currentMessage.video}.${messages.currentMessage.videoType}`);
                  }
                  else{
                    setVideoURL(messages.currentMessage.video);
                  }
                  setVideoVisible(true);
                }}
                style={{
                  height: 110,
                  borderRadius: 10,
                  width: 157,
                  marginBottom: 5,
                }}>
                <Image
                  source={{
                    uri: `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToKQNjs3EoTANQ57I-jdn5U6ZiNxjydRnfL1ye23GtMlKot0a4L-j0jsFxv0EHckArcDs&usqp=CAU`,
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderTopRightRadius: 10,
                    borderTopLeftRadius: 10,
                  }}></Image>
              </TouchableOpacity>
            );
          }}
        />
      ) : null}

    </KeyboardAwareScrollView>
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
