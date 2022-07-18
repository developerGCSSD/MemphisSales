import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  ImageBackground,
  Platform,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { RichEditor, RichToolbar } from 'react-native-pell-rich-editor';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Foundation from 'react-native-vector-icons/Foundation';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AwesomeAlert from 'react-native-awesome-alerts';
import RenderHTML from 'react-native-render-html';
import Toast from 'react-native-toast-message';
import Modal from 'react-native-modal';
import { connect } from 'react-redux';
import { decode } from 'html-entities';
import SendMessage from '../../apis/dashboard/sendMessage';
import AddLinkModal from '../../components/addLinkModal';
import StyleModal from '../../components/styleModal';
import Header from '../../components/header';
import Input from '../../components/input';
import {
  fontElementModel,
  fontSizes,
  htmlConfig,
  RichToolbarActions,
  textColors,
} from '../../res/constants';
import { COLORS } from '../../res/colors';
import styles from './styles';
import { SendWhatsAppMessage } from '../../apis/dashboard/WhatsApp';
import DropDown from '../../components/dropDown';
import GeneratePaymentLink from '../../apis/dashboard/generatePaymentLink';
const Message = props => {
  const { navigation, route } = props;
  const { width, height } = Dimensions.get('window');
  const request = route.params.lead;
  const messageDetails = route.params.message;
  const [toEmails, setToEmails] = useState([request.Client.email]);
  const [subject, setSubject] = useState(request.Request.subject ?? '');
  const [subjectAlert, setSubjectAlert] = useState(false);
  const [message, setMessage] = useState('');
  const [toCount, setToCount] = useState(1);
  const [loading, setLoading] = useState(false);
  const [linkModal, setLinkModal] = useState(false);
  const [linkText, setLinkText] = useState('');
  const [link, setLink] = useState('');
  const [loadingModal, setLoadingModal] = useState(false);
  const [fontModal, setFontModal] = useState(false);
  const [fontSize, setFontSize] = useState(2);
  const [colorModal, setColorModal] = useState(false);
  const [foreColor, setForeColor] = useState('#000000');
  const [backColor, setBackColor] = useState('#ffffff');
  const [colorType, setColorType] = useState('');
  const [sendType, setSendType] = useState('');

  const initialErrors = {
    toMails: [''],
    message: '',
    sendType: '',
  };
  const [errorsScheme, setErrorsScheme] = useState(initialErrors);
  let editor = useRef();
  const iconSize = 15;

  const checkEmailValidation = () => {
    if (toCount == 1 && toEmails[0]?.trim() == '') {
      setErrorsScheme({ ...errorsScheme, toMails: ['To email is required'] });
      return false;
    }

    if (message?.trim().length == 0) {
      setErrorsScheme({ ...errorsScheme, message: ['Message is required'] });
      return false;
    } else {
      let emailRegex = new RegExp(`[a-zA-Z0-9]+@[A-Za-z]+\.[A-Za-z]{2,3}`);
      const invalidEmails = [];
      toEmails.map((email, index) => {
        if (!emailRegex.test(email)) invalidEmails.push(index);
      });

      console.log(invalidEmails);
      let emailsErrors = [];
      if (invalidEmails.length > 0) {
        for (let index = 0; index < toCount; index++) {
          if (invalidEmails.includes(index))
            emailsErrors[index] = 'Invalid email';
          else emailsErrors[index] = '';
        }
        setErrorsScheme({ ...errorsScheme, toMails: emailsErrors });
        return false;
      }

      if (!sendType) {
        setErrorsScheme({ ...errorsScheme, sendType: ['Send Type is required'] });
        return false;
      } else {
        setErrorsScheme(initialErrors);
        return true;
      }
    }
  };

  const checkWhatsAppValidation = () => {
    if (message?.trim().length == 0) {
      setErrorsScheme({ ...errorsScheme, message: ['Message is required'] });
      return false;
    }

    if (!sendType) {
      setErrorsScheme({ ...errorsScheme, sendType: ['Send Type is required'] });
      return false;
    } else {
      setErrorsScheme(initialErrors);
      return true;
    }
  };

  const callSendWhatsAppMessage = () => {
    const { phone_code, phone } = request.Client;
    const clientPhoneNumber = `${phone_code}${phone}`;
    const tagsFreeMessage = message.replace(/<[^>]*>?/gm, '');

    SendWhatsAppMessage(
      clientPhoneNumber,
      tagsFreeMessage,
      request.Request.id,
      props.systemUser.token,
    )
      .then(res => {
        console.log(res, 'WHATSSSS');
        Toast.show({
          position: 'bottom',
          bottomOffset: styles.toastOffset,
          type: 'success',
          text1: 'WhatsApp',
          text2: `WhatsApp Message sent successfully ${decode('&#10004;')}`,
        });
        navigation.goBack();
        setLoading(false);
      })
      .catch(error => {
        // if (error.response.data.error.code == 131009)
        //   Toast.show({
        //     position: 'bottom',
        //     bottomOffset: styles.toastOffset,
        //     type: 'error',
        //     text1: 'WhatsApp Message',
        //     text2: `${request.Client.name}'s Phone Number has No WhatsApp`,
        //   });

        setLoading(false);
        console.error('WHATSAPP', error, error.response);
      });
  };

  const callSendMessage = () => {
    SendMessage(
      request.Request.id,
      props.systemUser.id,
      {
        to_re_mail: toEmails.join(),
        from_mail: request.Staff.system_mail,
        reply: message,
        subject: subject,
        submitted_by: 1,
      },
      props.systemUser.token,
    )
      .then(response => {
        console.log('SendMessageResponse', response);
        Toast.show({
          position: 'bottom',
          bottomOffset: styles.toastOffset,
          type: 'success',
          text1: 'E-mail',
          text2: `E-mail sent successfully ${decode('&#10004;')}`,
        });
        navigation.goBack();
      })
      .catch(error => {
        setLoading(false);
        console.error('SendMessageCall', error.response);
      });
  };

  const handleSendMessage = () => {
    if (sendType == 'E-Mail') {
      if (checkEmailValidation()) {
        if (subject?.trim().length == 0) setSubjectAlert(true);
        else {
          setLoading(true);
          callSendMessage();
        }
      }
    } else {
      if (checkWhatsAppValidation()) {
        setLoading(true);
        callSendWhatsAppMessage();
      }
    }
  };

  const SendButton = ({ onPress, title, loading, style }) => {
    return (
      <TouchableOpacity
        disabled={loading}
        style={{
          ...styles.sendOpacity,
          ...style,
        }}
        onPress={onPress}>
        {loading ? (
          <ActivityIndicator color={COLORS.white} />
        ) : (
          <Text style={styles.sendText}>{title}</Text>
        )}
      </TouchableOpacity>
    );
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
          mainViewStyle={{ top: 15 }}
          rightImage={
            messageDetails
              ? messageDetails.staff_id
                ? null
                : require('../../../assets/images/whiteReply.png')
              : null
          }
          rightImageStyle={{ left: width / 13 }}
          rightPress={() => {
            navigation.navigate('Message', { lead: request });
          }}
        />
      </ImageBackground>

      <Modal isVisible={loadingModal} backdropOpacity={0.2}>
        <ActivityIndicator
          style={{ bottom: height / 15 }}
          color={COLORS.orange}
          size="large"
        />
      </Modal>

      <AwesomeAlert
        show={subjectAlert}
        showProgress={false}
        message={'Do you want to send without a subject?'}
        title={'Empty subject'}
        closeOnTouchOutside={true}
        closeOnHardwareBackPress={true}
        showConfirmButton={true}
        showCancelButton={true}
        confirmText={'Ok'}
        confirmButtonColor={COLORS.purple}
        onConfirmPressed={() => {
          setSubjectAlert(false);
          setLoading(true);
          callSendMessage();
        }}
        cancelText={'Cancel'}
        cancelButtonColor={COLORS.purple}
        onCancelPressed={() => {
          setSubjectAlert(false);
        }}
        contentContainerStyle={styles.alertContentContainer}
        confirmButtonStyle={styles.alertConfirmButton}
        cancelButtonStyle={styles.alertConfirmButton}
        confirmButtonTextStyle={styles.alertConfirmButtonText}
        cancelButtonTextStyle={styles.alertConfirmButtonText}
        titleStyle={styles.alertTitle}
        onDismiss={() => setSubjectAlert(false)}
      />

      <KeyboardAwareScrollView
        style={styles.mainView}
        showsVerticalScrollIndicator={false}>
        <StyleModal
          modalVisible={fontModal}
          closeModal={() => setFontModal(false)}
          header="Font Size"
          data={fontSizes}
          isSelected={item => fontSize == item.settingSize}
          listText={item => `${item.size}px`}
          onPress={item => {
            setFontSize(item.settingSize);
            setFontModal(false);
          }}
          onModalHide={() => {
            setTimeout(() => {
              editor.current?.focusContentEditor();
            }, 200);
            editor.current.setFontSize(fontSize);
          }}
        />

        <StyleModal
          modalVisible={colorModal}
          closeModal={() => setColorModal(false)}
          header={colorType == 'fore' ? 'Font Color' : 'Text Highlight Color'}
          data={textColors}
          isSelected={item =>
            colorType == 'fore'
              ? foreColor == item.settingColor
              : backColor == item.settingColor
          }
          listText={item => item.color}
          onPress={item => {
            colorType == 'fore'
              ? setForeColor(item.settingColor)
              : setBackColor(item.settingColor);
            setColorModal(false);
          }}
          onModalHide={() => {
            setTimeout(() => {
              editor.current?.focusContentEditor();
            }, 200);
            colorType == 'fore'
              ? editor.current.setForeColor(foreColor)
              : colorType == 'back'
                ? editor.current.setHiliteColor(backColor)
                : null;
            editor.current?.focusContentEditor();
          }}
        />

        <AddLinkModal
          modalVisible={linkModal}
          closeModal={() => setLinkModal(false)}
          onchangeText={text => setLinkText(text)}
          onchangeLink={text => setLink(text)}
          insertLink={() => editor.current.insertLink(linkText, link)}
        />

        <View style={styles.textInputView}>
          <Text style={styles.text}>From</Text>

          <Input
            placeholder="From"
            viewStyle={styles.inputView}
            inputStyle={styles.input}
            value={
              messageDetails
                ? messageDetails.real_sender
                : request.Staff.work_mail
            }
            nonEditable={true}
            selection={{ start: 0 }}
          />
        </View>

        <View
          style={{
            ...styles.textInputView,
            marginTop: 10,
          }}>
          <Text style={styles.text}>To</Text>

          <View>
            {[...Array(toCount)].map((item, index) => (
              <View>
                <View
                  key={index}
                  style={{
                    ...styles.textInputView,
                    width: width * 0.79,
                    marginTop: index > 0 ? 10 : 0,
                  }}>
                  <Input
                    placeholder="To"
                    viewStyle={{
                      ...styles.inputView,
                      paddingBottom: 5,
                      width: messageDetails ? '100%' : '88%',
                    }}
                    inputStyle={{
                      ...styles.input,
                      paddingBottom: 0,
                    }}
                    value={toEmails[index]}
                    onChangeText={text => {
                      let emails = [...toEmails];
                      emails[index] = text;
                      setToEmails(emails);
                      let errors = errorsScheme.toMails;
                      errors[index] = '';
                      setErrorsScheme({ ...errorsScheme, toMails: errors });
                    }}
                    nonEditable={messageDetails}
                    keyboardType={'email-address'}
                    selection={messageDetails ? { start: 0 } : null}
                  />

                  {messageDetails ? null : (
                    <TouchableOpacity
                      style={styles.addEmailOpacity}
                      onPress={() => {
                        if (index == 0) {
                          setToCount(toCount + 1);
                          setToEmails([...toEmails, '']);
                        } else {
                          setToEmails(
                            toEmails.filter(item => item != toEmails[index]),
                          );
                          setToCount(toCount - 1);
                        }
                      }}>
                      {index == 0 ? (
                        <Ionicons
                          name="add-circle"
                          color={COLORS.purple}
                          size={25}
                        />
                      ) : (
                        <Ionicons
                          name="remove-circle"
                          color={COLORS.purple}
                          size={25}
                        />
                      )}
                    </TouchableOpacity>
                  )}
                </View>

                {errorsScheme.toMails[index] ? (
                  <Text style={{ right: 10, ...styles.errorText }}>
                    {errorsScheme.toMails[index]}
                  </Text>
                ) : null}
              </View>
            ))}
          </View>
        </View>

        <View
          style={{
            ...styles.textInputView,
            marginTop: 10,
          }}>
          <Text style={styles.text}>Subject</Text>

          <Input
            multiline
            placeholder="Subject"
            viewStyle={styles.inputView}
            inputStyle={styles.input}
            value={messageDetails ? messageDetails.subject?.trim() : subject}
            onChangeText={val => setSubject(val)}
            nonEditable={messageDetails}
            selection={messageDetails ? { start: 0 } : null}
          />
        </View>

        {messageDetails ? (
          <View style={styles.messageView}>
            <RenderHTML
              source={{
                html: messageDetails?.message.replace(
                  /\bwidth="(\d+)"/g,
                  'width=' + width * 0.87,
                ),
              }}
              contentWidth={width * 0.8}
              {...htmlConfig}
              renderersProps={{
                ...htmlConfig.renderersProps,
              }}
              customHTMLElementModels={{ font: fontElementModel }}
              debug={false}
            />
          </View>
        ) : (
          <View style={styles.editorView}>
            <RichEditor
              ref={editor}
              placeholder={'Enter your message'}
              useContainer={true}
              style={{ flex: 1 }}
              editorStyle={styles.editor}
              containerStyle={styles.editorContainer}
              onChange={async text => {
                setMessage(text);
                setErrorsScheme({ ...errorsScheme, message: '' });
                console.log(text);
              }}
            />

            <RichToolbar
              editor={editor}
              foreColor={() => {
                setColorType('fore');
                setColorModal(true);
              }}
              backColor={() => {
                setColorType('back');
                setColorModal(true);
              }}
              fontSize={() => setFontModal(true)}
              payment={() => {
                setLoadingModal(true);
                GeneratePaymentLink(request.Request.id, props.systemUser.token)
                  .then(link => {
                    editor.current.insertLink(link, link);
                    setLoadingModal(false);
                  })
                  .catch(error => {
                    setLoadingModal(false);
                    console.error('GeneratePaymentLinkCall', error);
                  });
              }}
              actions={RichToolbarActions}
              iconMap={{
                foreColor: ({ tintColor }) => (
                  <>
                    <Foundation
                      name="text-color"
                      size={iconSize}
                      color={tintColor}
                    />
                    <View
                      style={{
                        backgroundColor: foreColor,
                        width: iconSize - 2,
                        height: 4,
                      }}></View>
                  </>
                ),
                backColor: ({ tintColor }) => (
                  <>
                    <Foundation
                      name="background-color"
                      size={iconSize}
                      color={tintColor}
                    />
                    <View
                      style={{
                        backgroundColor: backColor,
                        width: iconSize - 2,
                        height: 4,
                      }}></View>
                  </>
                ),
                fontSize: ({ tintColor }) => (
                  <FontAwesome
                    name="text-height"
                    size={iconSize - 2}
                    color={tintColor}
                  />
                ),
                payment: ({ tintColor }) => (
                  <Ionicons
                    name="cash-outline"
                    size={iconSize}
                    color={tintColor}
                  />
                ),
              }}
              iconSize={iconSize}
              iconTint={COLORS.lightGrey1}
              disabledIconTint={COLORS.lightGrey1}
              selectedIconTint={COLORS.purple}
              onInsertLink={() => setLinkModal(true)}
            />

            {errorsScheme.message ? (
              <Text style={styles.errorText}>{errorsScheme.message}</Text>
            ) : null}
          </View>
        )}

        {messageDetails ? null : (
          <View style={styles.sendMessagesRow}>
            <View style={{ width: '50%' }}>
              <DropDown
                data={['E-Mail', 'WhatsApp']}
                placeholder="Send Type"
                viewStyle={{ width: '100%' }}
                buttonStyle={{ width: '100%' }}
                onSelect={item => {
                  setErrorsScheme({ ...errorsScheme, sendType: '' });
                  setSendType(item);
                }}
                selectedValue={sendType}
              />
              {!!errorsScheme.sendType && (
                <Text style={{ ...styles.errorText, width: '100%' }}>
                  {errorsScheme.sendType}
                </Text>
              )}
            </View>

            <SendButton
              title="Send"
              loading={loading}
              style={{
                backgroundColor: loading ? COLORS.lightGrey1 : COLORS.blue,
              }}
              onPress={handleSendMessage}
            />
          </View>
        )}
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'SPLASH');
  return {
    systemUser: state.authReducer.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(Message);
