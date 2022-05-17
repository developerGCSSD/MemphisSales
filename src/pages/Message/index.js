import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import {actions, RichEditor, RichToolbar} from 'react-native-pell-rich-editor';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Foundation from 'react-native-vector-icons/Foundation';
import Ionicons from 'react-native-vector-icons/Ionicons';
import RenderHTML, {
  HTMLContentModel,
  HTMLElementModel,
} from 'react-native-render-html';
import Toast from 'react-native-toast-message';
import table from '@native-html/table-plugin';
import WebView from 'react-native-webview';
import SendMessage from '../../apis/Dashboard/sendMessage';
import AddLinkModal from '../../components/addLinkModal';
import StyleModal from '../../components/styleModal';
import Header from '../../components/header';
import Input from '../../components/input';
import {fontSizes, textColors} from '../../res/constants';
import {COLORS} from '../../res/colors';
import styles from './styles';

const Message = ({navigation, route}) => {
  const {width, height} = Dimensions.get('window');
  const request = route.params.lead;
  const messageDetails = route.params.message;
  const [toEmails, setToEmails] = useState([request.Client.email]);
  const [subject, setSubject] = useState(request.Request.subject);
  const [message, setMessage] = useState('');
  const [toCount, setToCount] = useState(1);
  const [loading, setLoading] = useState(false);
  const [linkModal, setLinkModal] = useState(false);
  const [linkText, setLinkText] = useState('');
  const [link, setLink] = useState('');
  const [fontModal, setFontModal] = useState(false);
  const [fontSize, setFontSize] = useState(2);
  const [colorModal, setColorModal] = useState(false);
  const [color, setColor] = useState('');
  const [colorType, setColorType] = useState('');
  let editor = useRef();
  const iconSize = 15;
  const renderers = {
    table,
  };

  const htmlConfig = {
    renderers,
    WebView,
    renderersProps: {
      table: {
        animationType: 'animated',
        tableStyleSpecs: {
          outerBorderWidthPx: 1,
          rowsBorderWidthPx: 1,
          columnsBorderWidthPx: 1,
          fitContainerWidth: false,
        },
      },
    },
    defaultWebViewProps: {containerStyle: {width: width * 0.9}},
  };

  const fontElementModel = HTMLElementModel.fromCustomModel({
    tagName: 'font',
    contentModel: HTMLContentModel.mixed,
    getUADerivedStyleFromAttributes({face, color, size}) {
      let style = {};
      if (face) {
        style.fontFamily = face;
      }
      if (color) {
        style.color = color;
      }
      if (size) {
        style.fontSize = `${
          fontSizes.filter(item => item.settingSize == size)[0].size
        }px`;
      }

      return style;
    },
  });

  const customHTMLElementModels = {font: fontElementModel};

  const renderTo = () => {
    let ret = [];
    for (let i = 0; i < toCount; i++)
      ret.push(
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: width * 0.79,
            marginTop: i > 0 ? 10 : 0,
          }}>
          <Input
            placeholder="To"
            viewStyle={{
              width: messageDetails ? '100%' : '88%',
              borderWidth: 1,
              borderColor: COLORS.lightGrey1,
              alignSelf: 'center',
              paddingBottom: 5,
            }}
            inputStyle={{
              width: '100%',
              paddingHorizontal: 10,
            }}
            value={toEmails[i]}
            onChangeText={text => {
              let emails = [...toEmails];
              emails[i] = text;
              setToEmails(emails);
            }}
            nonEditable={messageDetails}
            keyboardType={'email-address'}
          />

          {messageDetails ? null : (
            <TouchableOpacity
              style={{width: '10%', alignItems: 'center'}}
              onPress={() =>
                i == 0 ? setToCount(toCount + 1) : setToCount(toCount - 1)
              }>
              {i == 0 ? (
                <Ionicons name="add-circle" color={COLORS.green} size={25} />
              ) : (
                <Ionicons name="remove-circle" color={COLORS.green} size={25} />
              )}
            </TouchableOpacity>
          )}
        </View>,
      );
    return ret;
  };

  //console.log(toEmails.join(), 'TO');

  return (
    <SafeAreaView style={styles.mainView}>
      <Header
        leftIcon
        leftPress={() => navigation.goBack()}
        centerText={messageDetails ? 'Show Message' : 'Send Message'}
      />

      <ScrollView style={styles.mainView} showsVerticalScrollIndicator={false}>
        <StyleModal
          modalVisible={fontModal}
          closeModal={() => setFontModal(false)}
          header="Font Size"
          data={fontSizes}
          isSelected={item => fontSize == item.settingSize}
          listText={item => `${item.size}px`}
          onPress={item => {
            editor.current.setFontSize(item.settingSize);
            setFontSize(item.settingSize);
            setFontModal(false);
          }}
        />

        <StyleModal
          modalVisible={colorModal}
          closeModal={() => setColorModal(false)}
          header={colorType == 'fore' ? 'Text Forecolor' : 'Text Backcolor'}
          data={textColors}
          isSelected={item => color == item.settingColor}
          listText={item => item.color}
          onPress={item => {
            colorType == 'fore'
              ? editor.current.setForeColor(item.settingColor)
              : colorType == 'back'
              ? editor.current.setHiliteColor(item.settingColor)
              : null;
            setColor(item.settingColor);
            setColorModal(false);
          }}
        />

        <AddLinkModal
          modalVisible={linkModal}
          closeModal={() => setLinkModal(false)}
          onchangeText={text => setLinkText(text)}
          onchangeLink={text => setLink(text)}
          insertLink={() => editor.current.insertLink(linkText, link)}
        />

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            width: width * 0.93,
            alignSelf: 'center',
            justifyContent: 'space-between',
          }}>
          <Text
            style={{
              color: COLORS.black,
              fontWeight: '500',
              fontSize: 12,
            }}>
            From
          </Text>

          <Input
            placeholder="From"
            viewStyle={{
              width: '85%',
              borderWidth: 1,
              borderColor: COLORS.lightGrey1,
              alignSelf: 'center',
            }}
            inputStyle={{
              width: '100%',
              paddingHorizontal: 10,
              paddingBottom: 5,
            }}
            value={request.Staff.work_mail}
            nonEditable={true}
          />
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            width: width * 0.93,
            alignSelf: 'center',
            justifyContent: 'space-between',
            marginTop: 10,
          }}>
          <Text
            style={{
              color: COLORS.black,
              fontWeight: '500',
              fontSize: 12,
            }}>
            To
          </Text>

          <View>{renderTo()}</View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            width: width * 0.93,
            alignSelf: 'center',
            justifyContent: 'space-between',
            marginTop: 10,
          }}>
          <Text
            style={{
              color: COLORS.black,
              fontWeight: '500',
              fontSize: 12,
            }}>
            Subject
          </Text>

          <Input
            multiline
            placeholder="Subject"
            viewStyle={{
              width: '85%',
              borderWidth: 1,
              borderColor: COLORS.lightGrey1,
              alignSelf: 'center',
            }}
            inputStyle={{
              width: '100%',
              paddingHorizontal: 10,
              paddingBottom: 5,
            }}
            value={messageDetails ? messageDetails.subject.trim() : subject}
            onChangeText={val => setSubject(val)}
            nonEditable={messageDetails}
          />
        </View>

        {messageDetails ? (
          <View
            style={{
              width: width * 0.93,
              alignSelf: 'center',
              marginVertical: 15,
              borderColor: COLORS.lightGrey1,
              borderWidth: 1,
              padding: 10,
            }}>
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
              customHTMLElementModels={customHTMLElementModels}
              debug={false}
            />
          </View>
        ) : (
          <View style={{minHeight: height / 2.2, marginTop: 15}}>
            <RichEditor
              ref={editor}
              placeholder={'Enter your Message'}
              useContainer={true}
              style={{flex: 1}}
              editorStyle={{
                backgroundColor: COLORS.white,
                placeholderColor: COLORS.lightGrey1,
              }}
              containerStyle={{
                backgroundColor: COLORS.white,
                width: width * 0.95,
                alignSelf: 'center',
                borderWidth: 1,
                borderColor: COLORS.lightGrey1,
                borderRadius: 5,
              }}
              onChange={async text => {
                setMessage(text);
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
              actions={[
                actions.setBold,
                actions.setItalic,
                actions.setUnderline,
                actions.setStrikethrough,
                actions.alignLeft,
                actions.alignCenter,
                actions.alignRight,
                actions.alignFull,
                actions.insertBulletsList,
                actions.insertOrderedList,
                actions.insertLink,
                'foreColor',
                'backColor',
                'fontSize',
                actions.indent,
                actions.outdent,
                actions.blockquote,
                actions.undo,
                actions.redo,
                actions.removeFormat,
                actions.line,
                actions.setSubscript,
                actions.setSuperscript,
              ]}
              iconMap={{
                foreColor: ({tintColor}) => (
                  <Foundation
                    name="text-color"
                    size={iconSize}
                    color={tintColor}
                  />
                ),
                backColor: ({tintColor}) => (
                  <Foundation
                    name="background-color"
                    size={iconSize}
                    color={tintColor}
                  />
                ),
                fontSize: ({tintColor}) => (
                  <FontAwesome
                    name="text-height"
                    size={iconSize - 2}
                    color={tintColor}
                  />
                ),
              }}
              iconSize={iconSize}
              iconTint={COLORS.lightGrey1}
              disabledIconTint={COLORS.lightGrey1}
              selectedIconTint={COLORS.orange}
              onInsertLink={() => setLinkModal(true)}
            />
          </View>
        )}

        {messageDetails ? null : (
          <TouchableOpacity
            style={{
              padding: 10,
              backgroundColor: COLORS.green,
              alignItems: 'center',
              marginTop: 20,
              alignSelf: 'flex-end',
              borderRadius: 2,
              marginRight: width / 20,
              marginBottom: height / 12,
              minWidth: width / 4,
            }}
            onPress={() => {
              setLoading(true);
              SendMessage(request.Request.id, 5, {
                to_re_mail: toEmails.join(),
                from_mail: request.Staff.system_mail,
                reply: message,
                subject: subject,
                submitted_by: 1,
              })
                .then(response => {
                  console.log('SendMessageResponse', response);
                  Toast.show({
                    position: 'bottom',
                    bottomOffset: height / 8,
                    type: 'success',
                    text1: 'Hello',
                    text2: 'This is some something 👋',
                  });
                  navigation.goBack();
                })
                .catch(error => {
                  setLoading(false);
                  console.error('SendMessageCall', error.response);
                });
            }}>
            {loading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text
                style={{
                  color: COLORS.white,
                  fontSize: 12,
                  fontWeight: '400',
                }}>
                Send message
              </Text>
            )}
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Message;
