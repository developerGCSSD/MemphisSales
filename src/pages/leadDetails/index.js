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
  Pressable,
  Alert,
  Button,
} from 'react-native';
import Pdf from 'react-native-pdf';
import DocumentPicker from 'react-native-document-picker';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import VideoPlayer from 'react-native-video-player';
import {useIsFocused} from '@react-navigation/native';
import {GiftedChat} from 'react-native-gifted-chat';
import Toast from 'react-native-toast-message';
import Modal from 'react-native-modal';
import {connect} from 'react-redux';
import {EmptyLoading} from '../../components/leadDetailsEmptyLoading';
import LeadDetailsHeader from '../../components/leadDetailsHeader';
import MessageCard from '../../components/messageCard';
import AwesomeAlert from 'react-native-awesome-alerts';
import Dropdown from '../../components/dropdown';
import Header from '../../components/header';
import Card from '../../components/card';
import ImagerPicker from 'react-native-image-crop-picker'
import LoadingView from '../../components/loadingView';
import {
  checkSensitiveData,
  getLatestDate,
  getMainFormat,
} from '../../res/Methods';
import notifee from '@notifee/react-native';
import {COLORS} from '../../res/colors';
import styles from './styles';
import DeviceInfo from 'react-native-device-info';
import {communicationTypeData} from '../../res/constants';
import GetRequestMessages from '../../apis/dashboard/getRequestMessages';
import GetRequestDetails from '../../apis/dashboard/getRequestDetails';
import getWhatsAppMessages from '../../apis/whatsapp/getMessages';
import GetTemplates from '../../apis/whatsapp/getTemplates';
import { SendWhatsAppTemplate } from '../../apis/whatsapp/sendTemplate';
import { SendWhatsAppMessage } from '../../apis/whatsapp/sendMessage';
import { SendWhatsAppImage } from '../../apis/whatsapp/sendImage';
import { SendWhatsAppDocument } from '../../apis/whatsapp/sendDocument';

const LeadDetails = props => {
  const {navigation, route} = props;
  const {width, height} = Dimensions.get('window');
  const requestID = route.params.requestID;
  const comeFromWhatsapp = route?.params?.whatsapp;
  console.log("comeFromWhatsapp2",comeFromWhatsapp);
  const statusType = route.params?.type;
  const [lead, setLead] = useState(null);
  const [smsMaxCount, setSmsMaxCount] = useState();
  const [templateDisable, setTemplateDisable] = useState();
  const [statuses, setStatuses] = useState();
  const [attachmentModal, setAttachmentModal] = useState(false);
  const [scrollEnd, setScrollEnd] = useState(false);
  const [messages, setMessages] = useState([]);
  const [mainMessage, setMainMessage] = useState();
  const [smsModal, setSmsModal] = useState(false);
  const [smsType, setSmsType] = useState('');
  const [smsOpen, setSmsOpen] = useState(false);
  const [image, setImage] = useState(null)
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
  const [whatsappText, setWhatsappText] = useState('docs');
  const [whatsappMessages, setWhatsappMessages] = useState([]);
  const [emailsLoading, setEmailsLoading] = useState(true);
  const [type, setType] = useState('all');
  const [communicationType, setCommunicationType] = useState(comeFromWhatsapp? "WhatsApp" : 'Email');
  const [latestMessage, setLatestMessage] = useState('');
  const [ISource, setISource] = useState([]);
  const [imageArray, setImageArray] = useState(null);
  const [documentArray, setDocumentArray] = useState(null);
  const [PdfSource, setPdfSource] = useState(null)
  const [isLoading, setLoading]= useState(false)
  const [showDocument, setShowDocument] = useState(false)
  const [documentPreview, setDocumentPreview]= useState(false)
  const isFocused = useIsFocused();
  const hasNotch = DeviceInfo?.hasNotch()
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
  const [refresh, setRefresh]= useState(false)
  const[count,setCount] = useState(0)

  useEffect(()=>{
    notifee.onForegroundEvent(({ type, detail }) => {
      console.warn("type",type);
      console.warn("detail",detail);
      setRefresh(!refresh)
      setCount({...count,count:count+1})
    })
  },[])
  
  useEffect(() => {
    GetRequestDetails(requestID, props.systemUser.token).then(response => {
      setLead(response.requests[0]);
      setSmsMaxCount(response.max_sms_count);
      setTemplateDisable(response.sms_disabled_template);
      setStatuses(response.statuses);
    });
    getWhatsAppConversation()
  }, [refresh,count]);
  
  useEffect(() => {
    if (!isFocused) return;
    GetRequestDetails(requestID, props.systemUser.token).then(response => {
      setLead(response.requests[0]);
      setSmsMaxCount(response.max_sms_count);
      setTemplateDisable(response.sms_disabled_template);
      setStatuses(response.statuses);
    });
    getWhatsAppConversation()    
  }, [isFocused,refresh,count]);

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
    setLoading(true)
    if (whatsappText?.text?.trim()?.length > 0 ||  !!documentArray  ) {
      if (checkSensitiveData(whatsappText.text) && !selectedTemplate || !!documentArray) {
        console.log('No Template');
        imageArray != null ? callSendWhatsAppImage() : documentArray != null ? callSendWhatsAppDocument() :  callSendWhatsAppMessage();
        setWhatsappText('');
        !!documentArray ? getWhatsAppMessages():
        setWhatsappMessages([...whatsappMessages,whatsappText]);
        GiftedChat.append(whatsappMessages, whatsappText);
        // setWhatsappMessages(previousMessages =>
        //   GiftedChat.append(previousMessages, whatsappText),
        // );
      } else if (checkSensitiveData(whatsappText.text) && selectedTemplate) {
        console.log('Template ');
        callSendWhatsAppTemplate();
        setWhatsappText('');
        setWhatsappMessages([...whatsappMessages,whatsappText]);
        GiftedChat.append(whatsappMessages, whatsappText);
        // setWhatsappMessages(previousMessages =>
        //   GiftedChat.append(previousMessages, whatsappText),
        // );
      }
    }
  };
  
  const onSendImage = () => {
        setLoading(true)
        callSendWhatsAppImage()
        getWhatsAppMessages()
    }
  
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
    

  const getWhatsAppConversation = (getLatestMessage) =>
    new Promise((resolve, reject) => {
      const clientPhoneNumber = lead?.Client.phone ?? '';
      getWhatsAppMessages(
        currentPage,
        clientPhoneNumber,
        lead?.Request?.id,
        props.systemUser.token,
      )
        .then(response => {
          console.warn("responsesssss",response);
          const formatResponse = getMainFormat(response, lead, clientName);

          const allMessages =
            currentPage > 1
              ? [...whatsappMessages, ...formatResponse]
              : formatResponse;

          setTotalPages(response.pages);
          console.log("response.pages",response);
          setWhatsappMessages(allMessages);
          console.log("whatsappMessages",allMessages)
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
      }).finally(()=>setLoading(false))
  };

  const callSendWhatsAppImage = () => {
    const clientPhoneNumber = lead?.Client?.phone;
    SendWhatsAppImage(
      clientPhoneNumber,
      whatsappText?.text,
      lead?.Request?.id,
      imageArray,
      whatsappText?.text,
      props.systemUser.token,
    )
      .then(() => {
        setSelectedTemplate(null);
        getWhatsAppConversation(false);
        setImageArray(null) 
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
      }).finally(() => setLoading(false))
  };

  const callSendWhatsAppDocument = () => {
    const clientPhoneNumber = lead?.Client?.phone;
    SendWhatsAppDocument(
      clientPhoneNumber,
      whatsappText?.text,
      lead?.Request?.id,
      documentArray,
      whatsappText?.text,
      props.systemUser.token,
    )
      .then(() => {
        setSelectedTemplate(null);
        getWhatsAppConversation(false);
        setDocumentArray(null) 
         setDocumentPreview(false)
      })
      .catch(error => {
        Toast.show({
          position: 'bottom',
          bottomOffset: styles.toastOffset,
          type: 'error',
          text1: 'WhatsApp Document',
          text2: error?.message,
        })
        console.error('WHATSAPP Error: ', error?.response, error);
      }).finally(()=>setLoading(false))
  };
  
  const callSendWhatsAppTemplate = () => {
    const clientPhoneNumber = lead?.Client?.phone;
    // const clientPhoneNumber = "+201289237239";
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
      }).finally(()=>setLoading(false))
  };

  const getMessagesWithLatestIndication = () => {
    if (currentPage > 1) {
      setCurrentPage(1);
      setWhatsappMessages([]);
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

  const handleDocumentSelection = useCallback(async () => {
    try {
      const response = await DocumentPicker.pick({
        presentationStyle: 'fullScreen',
      
  
      },
      {
        type: [DocumentPicker.types.pdf],
      })
      setPdfSource(response[0]?.uri)
      setDocumentArray(response)
      setAttachmentModal(false)
      setTimeout(() => {
        setDocumentPreview(true)
      }, 1000);
    } catch (err) {
      console.warn(err,"err in");
    }
  }, []);

  
  const options = {
    width: 400,
    height: 300,
    compressImageQuality: 0.8,
    compressImageMaxWidth: 500,
    compressImageMaxHeight: 500,
    multiple: true,
    mediaType: 'any',
    maxFiles: 1,
    forceJpg: true,
};

  const uploadMultipleImagePicker = () =>{
    ImagerPicker?.openPicker(options).then((response) => {
      console.log("response",response);
      setImageArray(response)
      setAttachmentModal(false)
     
  })    
  }
  const source = {uri: PdfSource, cache: true };

  return (
    <>
      <ImageBackground
        resizeMode="stretch"
        style={styles.imageBackground}
        source={require('../../../assets/images/menuRectangle.png')}>
        <Header
          leftIcon
          leftPress={() => {
            if(communicationType == "WhatsApp"){
              setCommunicationType('Email')
              return
            }
            if(communicationType == "Other"){
              setCommunicationType('WhatsApp')
              return
            }
            if (navigation.canGoBack()) navigation.goBack();
            else navigation.navigate('DashboardStack', {screen: 'Dashboard'});
          }}
          centerText="Lead Details"
          centerViewStyle={{right:Platform.OS=="ios"?0: 10}}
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
      {/* <Button title='lead' onPress={()=>console.log("lead",lead)}/> */}

      {lead ? (
        <>
          <KeyboardAwareScrollView
            keyboardShouldPersistTaps="always"
            extraScrollHeight={DeviceInfo.hasNotch() ? 38 : 24}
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
              isVisible={documentPreview}
              onBackdropPress={() => setDocumentPreview(false)}>
              <View style={styles.uploadDocumentModal}>
              {documentArray?.length > 0 && documentArray[0]?.type?.includes("pdf") || showDocument?
              <>
                {!isLoading ?
                <>
                {!showDocument ?
                <View style={styles.uploadDocumentView}>
                    <TouchableOpacity
                        onPress={() => setDocumentPreview(!documentPreview)}>
                        <Text style={styles.attachment_Cancel_Txt}>Cancel</Text>
                      </TouchableOpacity> 
                    <TouchableOpacity
                        onPress={onSend}>
                        <Text style={styles.attachment_Cancel_Txt}>Send</Text>
                    </TouchableOpacity>
                </View>
                : showDocument ?
                <TouchableOpacity
                  onPress={() => {
                    setShowDocument(false)
                    setDocumentPreview(!documentPreview);
                    }}
                  style={styles.cancel_Btn}>
                  <Text style={styles.attachment_Cancel_Txt}>Cancel</Text>
                </TouchableOpacity>
                : null }
                <Pdf source={source} style={styles.pdf_View}/>
                </>
                :
                <View style={styles.loading_View}>
                  <ActivityIndicator size={"small"}color={COLORS.blue} />
                  <Text style={{...styles.loading_Txt,color:COLORS.black}}>Loading...</Text>
                </View>
                }
              </>
              :
              <>
              <View style={styles.loading_View}>
                  <Text style={styles.no_Preview_Avaliabvle}>
                    No preview avaliable
                  </Text>
              </View>
              <TouchableOpacity
                 onPress={() => setDocumentPreview(!documentPreview)}
                 style={styles.cancel_Btn}>
                 <Text style={styles.attachment_Cancel_Txt}>Cancel</Text>
              </TouchableOpacity>
              </>
              }
              </View>
            </Modal>

            <Modal
              isVisible={attachmentModal}
              onBackdropPress={() => setAttachmentModal(false)}>
              <View style={styles.uploadAttachments}>
                <View>
                  <TouchableOpacity
                    onPress={uploadMultipleImagePicker}
                    style={styles.row_View}>
                    <Image
                      style={{...styles.iconStyle, width: 22, height: 22}}
                      source={require('../../../assets/images/image.png')}
                    />
                    <Text style={styles.attachment_Txt}>Photo</Text>
                  </TouchableOpacity>
                  <View style={styles.seperator} />
                  <TouchableOpacity
                    onPress={() =>
                      handleDocumentSelection()
                        .then(doc => {
                          setAttachmentModal(false);
                        })
                        .catch(err => {
                          console.error('error', err);
                        })
                    }
                    style={styles.row_View}>
                    <Image
                      style={styles.iconStyle}
                      source={require('../../../assets/images/google-docs.png')}
                    />
                    <Text style={styles.attachment_Txt}>Document</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity
                onPress={() => setAttachmentModal(!attachmentModal)}
                style={styles.cancel_Btn}>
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
                    if (smsType == 0 && lead?.Request?.custom_sms_count >= smsMaxCount){
                      setTimeout(() => {
                        setCustomLimitAlert(true);
                      }, 1000);
                    }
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
                          setCurrentPage(1);
                          setWhatsappMessages([]);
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
                     doFunction={()=>setRefresh(!refresh)}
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
                      lead={lead}
                    />
                  );
                }}></FlatList>
            ) :
             communicationType == 'WhatsApp' ? (
              <>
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
                minInputToolbarHeight={70}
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
                    style={{marginBottom: 15,top: 10}}
                    color={COLORS.purple}
                  />
                )}
                renderComposer={() => (
                  <View style={{marginBottom: Platform.OS == 'ios' && hasNotch ? 45 : Platform.OS == 'ios' && !hasNotch ? 40 : 0}}>
                    {!isLoading ?
                    <View style={styles.composerView}>
                      {selectedTemplate && templates?.filter(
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
                          autoCorrect={false}
                          textAlignVertical='bottom'
                          style={styles.composerTextInput}
                          placeholder="Enter Your Message"
                          multiline
                          // value={lead?.Client?.phone}
                          value={whatsappText?.text}
                          onChangeText={txt => {
                            setWhatsappText({
                              _id: (
                                parseInt(whatsappMessages[0]?._id) + 1
                              ).toString(),
                              createdAt: new Date(),
                              text: txt,
                              user: {
                                _id: 1,
                                avatar: '',
                                name: lead?.Staff?.name,
                              },
                            });
                          }}
                        />
                      )}

                      <View style={styles.composerButtonsView}>
                       {/* <TouchableOpacity style={{width: '25%', alignItems: 'center'}} */}
                       <TouchableOpacity style={{ alignItems: 'center'}}
                          onPress={() => { 
                            setShowDocument(false)
                            setAttachmentModal(!attachmentModal);
                            setImageArray(null);
                            setDocumentArray(null);
                          }}
                          // hitSlop={{top: 20, bottom: 20, left: 20, right: 20}}
                        >
                          <Image
                            style={{width: 25, height: 25, resizeMode: 'contain'}}
                            source={require('../../../assets/images/attachment.png')}
                          />
                      </TouchableOpacity>
                      {/* <TouchableOpacity style={{width: '30%', alignItems: 'center'}} */}
                      <TouchableOpacity style={{ alignItems: 'center'}}
                        onPress={() => setWhatsappModal(true)}
                        // hitSlop={{top: 20, bottom: 20, left: 20, right: 20}}
                        >
                        <Image
                          style={{width: 20, height: 20, resizeMode: 'contain'}}
                          source={require('../../../assets/images/layout.png')}/>
                      </TouchableOpacity>
                      {whatsappText?.text?.trim()?.length > 0 || imageArray?.length > 0 ? (
                        <TouchableOpacity
                          onPress={imageArray?.length > 0 ? onSendImage : onSend}
                          style={{
                            // width: '35%',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                          <Image
                            style={{width: 25, height: 25}}
                            source={require('../../../assets/images/send.png')}/>
                        </TouchableOpacity>
                      ) : (
                        <TouchableOpacity
                          disabled={true}
                          style={{
                            // width: '35%',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                          <Image 
                            source={require('../../../assets/images/dimmedSend.png')}
                            style={{width: 25, height: 25}}
                          />
                        </TouchableOpacity>
                        )}
                      </View>
                    </View>
                    :
                    <View style={{...styles.loading_View,left:width*0.4,position:Platform.OS=="ios"?"absolute":"relative" }}>
                      <ActivityIndicator size={'small'}color={COLORS.blue} />
                      <Text style={{...styles.loading_Txt,color:COLORS.black}}>Sending...</Text>
                    </View>
                    }
                    {imageArray?.length > 0 && (
                      <View style={{position:"absolute",bottom:Platform.OS=='android'? height * 0.075 : 10, margin:2, marginTop:5}}>
                        <FlatList
                          showsVerticalScrollIndicator={false}
                          keyExtractor={(item, index) => index}
                          numColumns={1}
                          data={imageArray}
                          renderItem={({item, index}) => (
                            <View style={{alignItems:"center",justifyContent:"center",margin:2}}>
                              <Pressable 
                                onPress={() => {
                                  console.log("item",item);
                                  setImageArray(imageArray.filter(itm => itm !== item));
                                  setISource(ISource.filter(itm => itm !== item));
                                }}
                                style={{zIndex:1,position:"absolute"}}>
                                <Ionicons
                                  name={'close'}
                                  size={20}
                                  color={COLORS.white}
                                />
                              </Pressable>
                                <Image 
                                    style={{width:45,height:45,borderRadius:22.5}} 
                                    source={{uri: `${item.path}`}}
                                />
                                <View style={{
                                  position: 'absolute',
                                  top: 0,
                                  left: 0,
                                  right: 0,
                                  bottom: 0,
                                  backgroundColor:"black",
                                  borderRadius:22.5,
                                  opacity:0.4
                                }}
                                />
                              </View>
                          )}
                        />
                      </View>
                    )}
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
                renderMessageImage={messages => {
                  return (
                    <View style={styles.videoOpacity}>
                      <Image
                        source={{
                          uri: `${messages.currentMessage?.image}`
                        }}
                        style={styles.videoImage}
                      />
                    </View>
                  );
                }} 
                renderCustomView={messages => {
                  return (
                    messages.currentMessage.document?
                    <Pressable 
                      onPress={() =>
                      {
                        setShowDocument(true)
                        setPdfSource(messages?.currentMessage?.document)
                        console.log("messages?.currentMessage", messages?.currentMessage);
                        setTimeout(() => {
                          setDocumentPreview(true)
                        }, 1000);
                      }}
                     style={{...styles.videoOpacity,height:20,marginBottom:0,margin:9,flexDirection:"row",alignItems:"center"}}
                     >
                      <AntDesign
                        name={'pdffile1'}
                        size={16}
                        style={{paddingRight: 5}}
                        color={COLORS.white}
                      />
                      <Text style={{color:COLORS.white,textDecorationLine:"underline",fontWeight:"700",marginRight:10}}>
                        Preview file
                      </Text>
                    </Pressable>
                    :
                    messages.currentMessage.sticker?
                    <View style={styles.videoOpacity}>
                    <Image
                      source={{
                        uri: `${messages.currentMessage?.sticker}`
                      }}
                      style={styles.videoImage}
                    />
                  </View>
                    :null
                  );
                }}                 
              />
              </>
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
