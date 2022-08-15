import React from 'react';
import { View, TouchableOpacity, Image, Text, Dimensions, Platform } from 'react-native';
import styles from './styles';
import { useNavigation } from '@react-navigation/native';

const MessageCard = ({ sender, cardMessage, fullMessage, date, isSalesMessage, messageType, index, messages, getScreenName, lead }) => {

    const { width, height } = Dimensions.get('window');
    const navigation = useNavigation();

    return (
        <View
            style={{
                ...styles.flatListView,
                marginBottom:
                    messages?.length - 1 == index ? height / 15 : 0,
                borderBottomWidth:
                    messages?.length - 1 == index ? 0 : 1,
            }}>
            {isSalesMessage ? null : (
                <TouchableOpacity
                    onPress={() => {
                        navigation.navigate(getScreenName(), { lead: lead });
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
                            isSalesMessage,
                            sender,
                            subject: cardMessage,
                            message: fullMessage,
                            messageType
                        },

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
                            {sender}
                        </Text>

                        <Text numberOfLines={1} style={styles.msgName}>
                            {cardMessage}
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
                        <Text style={styles.msgDate}>
                            {date}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        </View>
    )
};
export default MessageCard;
