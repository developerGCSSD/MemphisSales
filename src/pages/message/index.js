import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  ImageBackground,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {RichEditor, RichToolbar} from 'react-native-pell-rich-editor';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Foundation from 'react-native-vector-icons/Foundation';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AwesomeAlert from 'react-native-awesome-alerts';
import RenderHTML from 'react-native-render-html';
import Toast from 'react-native-toast-message';
import {connect} from 'react-redux';
import GeneratePaymentLink from '../../apis/dashboard/generatePaymentLink';
import SendMessage from '../../apis/dashboard/sendMessage';
import AddImageModal from '../../components/addImageModal';
import AddLinkModal from '../../components/addLinkModal';
import LoadingModal from '../../components/loadingModal';
import AuthButton from '../../components/authButton';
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
import {checkSensitiveData, hideEmail, hideUserData} from '../../res/Methods';
import {COLORS} from '../../res/colors';
import styles from './styles';
import { array } from 'yup';

const Message = props => {
  const {navigation, route} = props;
  const {width, height} = Dimensions.get('window');
  const request = route.params.lead;
  console.log("requestrequest",request);
  const messageDetails = route.params.message;
  const replySubject = route.params.subject;
  const isSalesMessage = route.params.isSalesMessage;
  const [toEmails, setToEmails] = useState([
    messageDetails
      ? isSalesMessage
        ? request.Client.name
        : request.Staff.name
      : request.Client.email,
  ]);
  const [subject, setSubject] = useState(
    replySubject
      ? replySubject
      : request?.RequestReply
      ? request?.RequestReply[0]?.subject
      : '',
  );
  const [subjectAlert, setSubjectAlert] = useState(false);
  const [message, setMessage] = useState('');
  const [toCount, setToCount] = useState(1);
  const [loading, setLoading] = useState(false);
  const [linkModal, setLinkModal] = useState(false);
  const [imageModal, setImageModal] = useState(false);
  const [linkText, setLinkText] = useState('');
  const [link, setLink] = useState('');
  const [loadingModal, setLoadingModal] = useState(false);
  const [fontModal, setFontModal] = useState(false);
  const [fontSize, setFontSize] = useState(2);
  const [colorModal, setColorModal] = useState(false);
  const [foreColor, setForeColor] = useState('#000000');
  const [backColor, setBackColor] = useState('#ffffff');
  const [colorType, setColorType] = useState('');
  const [imageData, setImageData] = useState({});

  const initialErrors = {
    toMails: [''],
    message: '',
  };
  const [errorsScheme, setErrorsScheme] = useState(initialErrors);
  let editor = useRef();
  const iconSize = 15;

  const checkEmailValidation = () => {
    if (toCount == 1 && toEmails[0]?.trim() == '') {
      setErrorsScheme({...errorsScheme, toMails: ['To email is required']});
      return false;
    }

    if (message?.trim().length == 0) {
      setErrorsScheme({...errorsScheme, message: ['Message is required']});
      return false;
    } else {
      let emailRegex = new RegExp(`[a-zA-Z0-9]+@[A-Za-z-Z0-9]+\.[A-Za-z]{2,3}`);
      // let emailRegex = new RegExp(`[a-zA-Z0-9]+@[A-Za-z]+\.[A-Za-z]{2,3}`);
      const invalidEmails = [];
      toEmails.map((email, index) => {
        if (!emailRegex.test(email.replace(/[*]/g,'')))
          invalidEmails.push(index);
      });

      let emailsErrors = [];
      if (invalidEmails.length > 0) {
        for (let index = 0; index < toCount; index++) {
          if (invalidEmails.includes(index))
            emailsErrors[index] = 'Invalid email';
          else emailsErrors[index] = '';
        }
        setErrorsScheme({...errorsScheme, toMails: emailsErrors});
        return false;
      } else {
        setErrorsScheme(initialErrors);
        return true;
      }
    }
  };


  const trimEmail = (email) => {
    const res =  email.substring(0, email.indexOf("@"));
    // let fromEmail = res+'@'+request.Request?.mail_domain+':'+request.Request?.domain_title
    let fromEmail = res+'@'+request.Request?.mail_domain
    console.log("fromEmail",fromEmail);
    return fromEmail
  }


  const callSendMessage = () => {

    SendMessage(
      request.Request.id,
      props.systemUser.id,
      {
        to_re_mail: toEmails.join(),
        // from_mail: request.Staff.system_mail,
        from_mail:trimEmail(request.Staff.system_mail),
        reply: message,
        subject: subject,
        submitted_by: 1,
      },
      props.systemUser.token,
    )
      .then(() => {
        Toast.show({
          position: 'bottom',
          bottomOffset: styles.toastOffset,
          type: 'success',
          text1: 'E-mail',
          text2: 'E-mail sent successfully',
        });
        navigation.goBack();
      })
      .catch(error => {
        setLoading(false);
        console.error('SendMessageCall', error.response);
      });
  };

  const handleSendMessage = () => {
    if (checkEmailValidation() && checkSensitiveData(message)) {
      if (subject?.trim().length == 0) setSubjectAlert(true);
      else {
        setLoading(true);
        callSendMessage();
      }
    }
  };

  return (
    <SafeAreaView style={styles.mainView}>
      <ImageBackground
        resizeMode="stretch"
        style={styles.imageBackground}
        source={require('../../../assets/images/menuRectangle.png')}>
        <Header
          leftIcon
          leftPress={() => navigation.goBack()}
          centerText={messageDetails ? 'Show Message' : 'Send Message'}
          mainViewStyle={{top: height / 24}}
          rightImage={
            messageDetails && !isSalesMessage
              ? require('../../../assets/images/whiteReply.png')
              : null
          }
          rightImageStyle={{left: width / 13}}
          rightPress={() => {
            navigation.replace('Message', {
              lead: request,
              subject: subject,
            });
          }}
        />
      </ImageBackground>

      <LoadingModal isVisible={loadingModal} />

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

        <AddImageModal
          modalVisible={imageModal}
          closeModal={() => setImageModal(false)}
          imageData={imageData}
          setting={(header, value) => {
            const obj = JSON.parse(JSON.stringify(imageData));
            obj[header] = value;
            setImageData(obj);
          }}
          onClear={() => setImageData({})}
          insertImage={() => {
            let imageStyle = '';
            if (imageData['Width'])
              imageStyle += `width:${imageData['Width']}px;`;
            if (imageData['Height'])
              imageStyle += `height:${imageData['Height']}px;`;
            if (imageData['Border'])
              imageStyle += `border: ${imageData['Border']}px solid #000000;`;
            if (imageData['HSpace']) {
              imageStyle += `margin-left:${imageData['HSpace']}px;`;
              imageStyle += `margin-right:${imageData['HSpace']}px;`;
            }
            if (imageData['VSpace']) {
              imageStyle += `margin-bottom:${imageData['VSpace']}px;`;
              imageStyle += `margin-top:${imageData['VSpace']}px;`;
            }
            if (imageData['Align'] && imageData['Align']?.value)
              imageStyle += `float:${imageData['Align'].value};`;
            editor.current.insertImage(imageData['URL*'], imageStyle);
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
                ? isSalesMessage
                  ? request.Staff.name
                  : request.Client.name
                : hideEmail(request.Staff.system_mail)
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
                    value={hideEmail(toEmails[index])}
                    onChangeText={text => {
                      let emails = [...toEmails];
                      emails[index] = text;
                      setToEmails(emails);
                      let errors = errorsScheme.toMails;
                      errors[index] = '';
                      setErrorsScheme({...errorsScheme, toMails: errors});
                    }}
                    nonEditable={messageDetails}
                    keyboardType={'email-address'}
                    selection={messageDetails ? {start: 0} : null}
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
                  <Text style={{right: 10, ...styles.errorText}}>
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
            value={subject}
            onChangeText={val => setSubject(val)}
            nonEditable={messageDetails}
            selection={messageDetails ? {start: 0} : null}
          />
        </View>

        {messageDetails ? (
          <View style={styles.messageView}>
            <RenderHTML
              source={{
                html: hideUserData(
                  messageDetails?.message?.replace(
                    /\bwidth="(\d+)"/g,
                    'width=' + width * 0.87,
                  ),
                ),
              }}
              contentWidth={width * 0.8}
              {...htmlConfig}
              renderersProps={{
                ...htmlConfig.renderersProps,
              }}
              customHTMLElementModels={{font: fontElementModel}}
              debug={false}
              defaultTextProps={{selectable: true}}
            />
          </View>
        ) : (
          <View style={styles.editorView}>
            <RichEditor
              ref={editor}
              placeholder={'Enter your message'}
              useContainer={true}
              style={{flex: 1}}
              editorStyle={styles.editor}
              containerStyle={styles.editorContainer}
              onChange={async text => {
                setMessage(text);
                setErrorsScheme({...errorsScheme, message: ''});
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
                foreColor: ({tintColor}) => (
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
                backColor: ({tintColor}) => (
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
                fontSize: ({tintColor}) => (
                  <FontAwesome
                    name="text-height"
                    size={iconSize - 2}
                    color={tintColor}
                  />
                ),
                payment: ({tintColor}) => (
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
              onPressAddImage={() => setImageModal(true)}
            />

            {errorsScheme.message ? (
              <Text style={styles.errorText}>{errorsScheme.message}</Text>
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

export default connect(mapStateToProps, null)(Message);
