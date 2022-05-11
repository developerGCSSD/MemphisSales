import React, {useState} from 'react';
import {View, Text, Dimensions, TouchableOpacity} from 'react-native';
import Header from '../../components/header';
import Input from '../../components/input';
import {COLORS} from '../../res/colors';
import styles from './styles';

const Reply = ({navigation, route}) => {
  const {width, height} = Dimensions.get('window');
  const request = route.params.lead;
  const [subject, setSubject] = useState('');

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
          value={request.salesEmail}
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
          value={request.email}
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
          value={
            subject.length > 0 ? subject : 'RE: Abu Dhabi Tour from Dubai Port'
          }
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
          paddingBottom: height / 20,
          paddingHorizontal: 10,
          width: '100%',
          height: height / 2,
          textAlignVertical: 'top',
        }}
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
        }}
        onPress={() => {
          // Toast.show({
          //   position: 'bottom',
          //   bottomOffset: 20,
          //   type: 'success',
          //   text1: 'Hello',
          //   text2: 'This is some something 👋',
          // });
          //navigation.navigate('Reply');
          navigation.goBack();
        }}>
        <Text
          style={{
            color: COLORS.white,
            fontSize: 12,
            fontWeight: '400',
          }}>
          Send message
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Reply;
