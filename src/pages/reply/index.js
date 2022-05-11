import React, {useState} from 'react';
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import SendMessage from '../../apis/Dashboard/sendMessage';
import Header from '../../components/header';
import Input from '../../components/input';
import {COLORS} from '../../res/colors';
import styles from './styles';

const Reply = ({navigation, route}) => {
  const {width, height} = Dimensions.get('window');
  const request = route.params.lead;
  const [subject, setSubject] = useState(request.Request.subject);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  return (
    <View style={styles.mainView}>
      <Header
        leftIcon
        leftPress={() => navigation.goBack()}
        centerText="Send Message"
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
          value={subject}
          onChangeText={val => setSubject(val)}
        />
      </View>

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
            to_re_mail: request.Staff.work_mail,
            from_mail: request.Client.email,
            reply: message,
            subject: subject,
          })
            .then(response => {
              console.log('res', response);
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
    </View>
  );
};

export default Reply;
