import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Dimensions,
  SafeAreaView,
  ImageBackground,
  Platform,
  TextInput,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Toast from 'react-native-toast-message';
import {connect} from 'react-redux';
import GeneratePaymentLink from '../../apis/dashboard/generatePaymentLink';
import Autolink from 'react-native-autolink';
import {SendWhatsAppTemplate} from '../../apis/whatsapp/sendTemplate';
import {SendWhatsAppMessage} from '../../apis/whatsapp/sendMessage';
import GetTemplates from '../../apis/whatsapp/getTemplates';
import LoadableImage from '../../components/loadableImage';
import LoadingModal from '../../components/loadingModal';
import AuthButton from '../../components/authButton';
import Dropdown from '../../components/dropdown';
import Header from '../../components/header';
import Input from '../../components/input';
import {hideUserData} from '../../res/Methods';
import {COLORS} from '../../res/colors';
import styles from './styles';

const WhatsAppMessage = props => {
  const {navigation, route} = props;
  const {width, height} = Dimensions.get('window');
  const request = route.params.lead;
  const messageDetails = route.params.message;
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingModal, setLoadingModal] = useState(false);
  const [templates, setTemplates] = useState(null);
  const [templateOpen, setTemplateOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const initialErrors = {
    message: '',
  };
  const [errorsScheme, setErrorsScheme] = useState(initialErrors);

  useEffect(() => {
    GetTemplates(props.systemUser.token)
      .then(data => {
        setTemplates([{value: 0, label: 'Choose Template'}, ...data?.msg]);
      })
      .catch(error => console.error('GetTemplates Whatsapp', error));
  }, []);

  const checkWhatsAppValidation = () => {
    if (message?.trim().length == 0) {
      setErrorsScheme({...errorsScheme, message: ['Message is required']});
      return false;
    } else {
      setErrorsScheme(initialErrors);
      return true;
    }
  };

  const callSendWhatsAppMessage = () => {
    const clientPhoneNumber = request.Client.phone;
    SendWhatsAppMessage(
      clientPhoneNumber,
      message,
      request.Request.id,
      props.systemUser.token,
    )
      .then(() => {
        Toast.show({
          position: 'bottom',
          bottomOffset: styles.toastOffset,
          type: 'success',
          text1: 'WhatsApp',
          text2: 'WhatsApp Message sent successfully',
        });
        navigation.goBack();
        setLoading(false);
      })
      .catch(error => {
        Toast.show({
          position: 'bottom',
          bottomOffset: styles.toastOffset,
          type: 'error',
          text1: 'WhatsApp Message',
          text2: error?.message,
        });

        setLoading(false);
        console.error('WHATSAPP Error: ', error?.response, error);
      });
  };

  const callSendWhatsAppTemplate = () => {
    const clientPhoneNumber = request.Client.phone;
    const filtered = templates?.filter(
      temp => temp?.WaTemplate?.id == selectedTemplate,
    )[0];
    SendWhatsAppTemplate(
      filtered?.WaTemplate?.template_name,
      clientPhoneNumber,
      request.Request.id,
      message,
      request.Client.name,
      request.Staff.name,
      props.systemUser.token,
    )
      .then(() => {
        Toast.show({
          position: 'bottom',
          bottomOffset: styles.toastOffset,
          type: 'success',
          text1: 'WhatsApp',
          text2: 'WhatsApp Message sent successfully',
        });
        navigation.goBack();
        setLoading(false);
      })
      .catch(error => {
        Toast.show({
          position: 'bottom',
          bottomOffset: styles.toastOffset,
          type: 'error',
          text1: 'WhatsApp Message',
          text2: error?.message,
        });

        setLoading(false);
        console.error('WHATSAPP Template Error: ', error, error?.response);
      });
  };

  const checkSensitiveData = () => {
    let sensitiveData = hideUserData(message);
    if (sensitiveData !== message) {
      Toast.show({
        position: 'bottom',
        bottomOffset: styles.toastOffset,
        type: 'error',
        text1: 'Sensitive Data',
        text2: 'Please remove any phone or email from message',
      });
      return false;
    } else {
      return true;
    }
  };

  const handleSendMessage = () => {
    if (
      checkWhatsAppValidation() &&
      checkSensitiveData() &&
      !selectedTemplate
    ) {
      console.log('No Template');
      setLoading(true);
      callSendWhatsAppMessage();
    } else {
      console.log('Template');
      setLoading(true);
      callSendWhatsAppTemplate();
    }
  };

  const generatePaymentLink = () => {
    setLoadingModal(true);
    GeneratePaymentLink(request.Request.id, props.systemUser.token)
      .then(link => {
        setMessage(`${message}${link}`);
        setLoadingModal(false);
      })
      .catch(error => {
        setLoadingModal(false);
        console.error('GeneratePaymentLinkCall', error);
      });
  };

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
          leftPress={() => navigation.goBack()}
          centerText={messageDetails ? 'Show Message' : 'Send Message'}
          mainViewStyle={{top: 15}}
          rightImage={
            messageDetails
              ? messageDetails.isSalesMessage
                ? null
                : require('../../../assets/images/whiteReply.png')
              : null
          }
          rightImageStyle={{left: width / 13}}
          rightPress={() => {
            navigation.navigate('WhatsAppMessage', {lead: request});
          }}
        />
      </ImageBackground>

      <LoadingModal isVisible={loadingModal} />

      <KeyboardAwareScrollView
        style={styles.mainView}
        showsVerticalScrollIndicator={false}>
        <View style={styles.textInputView}>
          <Text style={styles.text}>From</Text>

          <Input
            placeholder="From"
            viewStyle={styles.inputView}
            inputStyle={styles.input}
            value={
              messageDetails
                ? messageDetails.isSalesMessage
                  ? request.Staff.name
                  : request.Client.name
                : request.Staff.name
            }
            nonEditable={true}
            selection={{start: 0}}
          />
        </View>

        <View
          style={{
            ...styles.textInputView,
            marginTop: 10,
          }}>
          <Text style={styles.text}>To</Text>

          <Input
            placeholder="To"
            viewStyle={styles.inputView}
            inputStyle={styles.input}
            value={
              messageDetails
                ? messageDetails.isSalesMessage
                  ? request.Client.name
                  : request.Staff.name
                : request.Client.name
            }
            nonEditable={true}
          />
        </View>

        {messageDetails ? null : (
          <View
            style={{
              ...styles.textInputView,
              marginTop: 10,
            }}>
            <Text style={styles.text}>Template</Text>

            <Dropdown
              zIndex={2000}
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
                  setMessage('');
                } else {
                  setSelectedTemplate(selectedItem);
                  const filtered = templates?.filter(
                    temp => temp?.WaTemplate?.id == selectedItem?.value,
                  )[0];
                  if (filtered?.WaTemplate?.has_body == false)
                    setMessage(
                      filtered?.WaTemplate?.body
                        ?.replace('{{1}}', request.Client.name)
                        ?.replace('{{2}}', request.Staff.name),
                    );
                  else setMessage('');
                }
              }}
              setOpen={setTemplateOpen}
              setValue={setSelectedTemplate}
              multiple={false}
              dropdownStyle={{borderWidth: 1, borderColor: COLORS.lightGrey3}}
              style={{width: width * 0.79}}
            />
          </View>
        )}

        {messageDetails ? (
          messageDetails.messageType == 'text' ||
          messageDetails.messageType == 'template' ? (
            <View style={{width: width}}>
              <View
                style={{
                  ...styles.messageView,
                  marginBottom: messageDetails ? 0 : height / 12,
                }}>
                <Text>{hideUserData(messageDetails.message)}</Text>
              </View>

              {messageDetails.error ? (
                <Text
                  style={{
                    ...styles.errorText,
                    alignSelf: 'flex-start',
                    marginLeft: width / 20,
                  }}>
                  {messageDetails?.error}
                </Text>
              ) : null}
            </View>
          ) : messageDetails.messageType == 'image' ? (
            <LoadableImage
              url={messageDetails.message}
              imageStyle={styles.imageView}
            />
          ) : null
        ) : (
          <View style={styles.sendMessageContainer}>
            <Autolink
              url={true}
              linkStyle={styles.linkStyle}
              stripPrefix={false}
              text={message}
              component={TextInput}
              multiline={true}
              placeholder="Enter your message"
              textAlignVertical="top"
              style={{
                ...styles.editorContainer,
                ...styles.whatsAppEditorContainer,
              }}
              onChangeText={async text => {
                setMessage(text);
                setErrorsScheme({...errorsScheme, message: ''});
              }}
              editable={
                selectedTemplate &&
                templates?.filter(
                  temp => temp?.WaTemplate?.id == selectedTemplate,
                )[0]?.WaTemplate?.has_body == false
                  ? false
                  : true
              }
            />

            <View style={styles.sendMessageOptions}>
              <Ionicons
                name="cash-outline"
                size={15}
                color={COLORS.grey1}
                onPress={generatePaymentLink}
              />
            </View>

            {errorsScheme.message ? (
              <Text style={{...styles.errorText, alignSelf: 'flex-start'}}>
                {errorsScheme.message}
              </Text>
            ) : null}
          </View>
        )}

        {messageDetails ? null : (
          <AuthButton
            title="Send"
            onPress={handleSendMessage}
            loading={loading}
            textStyle={styles.sendText}
            buttonStyle={{
              ...styles.sendOpacity,
              backgroundColor: loading ? COLORS.lightGrey1 : COLORS.blue,
            }}
          />
        )}
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  return {
    systemUser: state.authReducer.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(WhatsAppMessage);
