import React from 'react';
import {View, TouchableOpacity, Image, Text, Platform} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styles from './styles';
import {COLORS} from '../../res/colors';

const MessageCard = ({
  subject,
  fullMessage,
  date,
  isSalesMessage,
  messageType,
  index,
  messages,
  getScreenName,
  lead,
  status,
  error,
}) => {
  const navigation = useNavigation();

  return (
    <View
      style={{
        ...styles.flatListView,
        borderBottomWidth: messages?.length - 1 == index ? 0 : 1,
      }}>
      {isSalesMessage ? null : (
        <TouchableOpacity
          onPress={() => {
            navigation.navigate(getScreenName(), {
              lead: lead,
              subject: subject,
              isSalesMessage: isSalesMessage,
            });
          }}
          style={styles.replyOpacity}>
          <Image
            style={styles.arrowImage}
            source={require('../../../assets/images/reply.png')}></Image>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        onPress={() => {
          navigation.navigate(getScreenName(), {
            lead: lead,
            message: {
              message: fullMessage,
              messageType,
              error,
            },
            subject: subject,
            isSalesMessage: isSalesMessage,
          });
        }}
        style={{
          ...styles.quesOpacity,
          width: isSalesMessage ? '100%' : '95%',
        }}>
        <View style={styles.view}>
          <View
            style={{
              width: isSalesMessage
                ? Platform.OS == 'android'
                  ? '75%'
                  : '70%'
                : Platform.OS == 'android'
                ? '68%'
                : '63%',
            }}>
            <Text style={styles.salesName}>
              {isSalesMessage ? lead.Staff.name : lead.Client.name}
            </Text>

            <Text
              numberOfLines={1}
              style={{
                ...styles.msg,
                color: status == 'failed' ? COLORS.red : COLORS.purple,
              }}>
              {subject}
            </Text>
          </View>

          <View
            style={{
              width: isSalesMessage
                ? Platform.OS == 'android'
                  ? '20%'
                  : '25%'
                : Platform.OS == 'android'
                ? '26.5%'
                : '32.2%',
            }}>
            <Text style={styles.msgDate}>{date}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default MessageCard;
