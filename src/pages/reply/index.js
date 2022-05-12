import React, {useState} from 'react';
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import RenderHTML from 'react-native-render-html';
import table from '@native-html/table-plugin';
import WebView from 'react-native-webview';
import SendMessage from '../../apis/Dashboard/sendMessage';
import Header from '../../components/header';
import Input from '../../components/input';
import {COLORS} from '../../res/colors';
import styles from './styles';

const Reply = ({navigation, route}) => {
  const {width, height} = Dimensions.get('window');
  const request = route.params.lead;
  const messageDetails = route.params.message;
  const [subject, setSubject] = useState(request.Request.subject);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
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

  return (
    <ScrollView style={styles.mainView} showsVerticalScrollIndicator={false}>
      <Header
        leftIcon
        leftPress={() => navigation.goBack()}
        centerText={messageDetails ? 'Show Message' : 'Send Message'}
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

        <Input
          placeholder="To"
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
          value={request.Client.email}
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
              html: messageDetails.message.replace(
                /\bwidth="(\d+)"/g,
                'width=' + width * 0.87,
              ),
            }}
            contentWidth={width * 0.8}
            {...htmlConfig}
            renderersProps={{
              ...htmlConfig.renderersProps,
            }}
            debug={false}
          />
        </View>
      ) : (
        <Input
          multiline
          placeholder="Enter your Message"
          viewStyle={{
            width: width * 0.93,
            borderWidth: 1,
            borderColor: COLORS.lightGrey1,
            alignSelf: 'center',
            marginTop: 15,
            height: height / 2,
          }}
          inputStyle={{
            paddingHorizontal: 10,
            paddingTop: 20,
            paddingBottom: height / 20,
            width: '100%',
            height: height / 2,
            textAlignVertical: 'top',
          }}
          value={message}
          onChangeText={val => setMessage(val)}
        />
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
            marginBottom: height / 10,
            minWidth: width / 4,
          }}
          onPress={() => {
            setLoading(true);
            SendMessage(request.Request.id, 5, {
              to_re_mail: 'ayahamdy2706@gmail.com', //request.Client.email,
              from_mail: request.Staff.work_mail,
              reply: message,
              subject: subject,
            })
              .then(response => {
                console.log('SendMessageResponse', response);
                navigation.goBack();
              })
              .catch(error => {
                setLoading(false);
                console.error('SendMessage', error);
              });
            // Toast.show({
            //   position: 'bottom',
            //   bottomOffset: 20,
            //   type: 'success',
            //   text1: 'Hello',
            //   text2: 'This is some something 👋',
            // });
            //navigation.navigate('Reply');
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
  );
};

export default Reply;
