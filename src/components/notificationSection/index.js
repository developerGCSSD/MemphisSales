import React, {useState} from 'react';
import {Image, Text, View, TouchableOpacity, Dimensions} from 'react-native';
import LoadingModal from '../LoadingModal';
import moment from 'moment';
import {COLORS} from '../../res/colors';
import styles from './styles';

const NotificationSection = ({
  navigation,
  title,
  date,
  image,
  imageUrl,
  mainViewStyle,
  onPress,
  read,
  index,
}) => {
  const {width, height} = Dimensions.get('window');
  const [loadingModal, setLoadingModal] = useState(false);
  const time = moment(date);

  return (
    <>
      {/* {index == 0 ? (
        <TouchableOpacity
          style={{
            marginHorizontal: 10,
            alignSelf: 'flex-end',
            paddingVertical: 10,
          }}
          onPress={() => {
            setLoadingModal(true);
            onPress(1);
          }}>
          <Text
            style={{
              color: COLORS.purple,
              fontSize: 12,
              fontWeight: '400',
            }}>
            Mark all as read
          </Text>
        </TouchableOpacity>
      ) : null} */}

      <View
        style={{
          ...styles.mainView,
          ...mainViewStyle,
          backgroundColor: read ? 'white' : COLORS.grey3,
        }}>
        <LoadingModal isVisible={loadingModal} />

        <View style={{flexDirection: 'row'}}>
          <View style={{flexDirection: 'row'}} onPress={onPress}>
            <Image
              style={styles.image}
              source={imageUrl ? {uri: imageUrl} : image}
            />

            <View style={styles.view}>
              <Text style={styles.text1}>{title}</Text>

              <Text style={styles.text2}>
                {`${time.format('MMM DD')} at ${time.format('h:mm A')}`}
              </Text>
            </View>
          </View>
        </View>

        <View style={{flexDirection: 'row', marginTop: 5}}>
          <TouchableOpacity
            style={{
              marginLeft: width / 8,
              paddingVertical: 5,
            }}
            onPress={() => {
              setLoadingModal(true);
              onPress(0);
            }}>
            <Text
              style={{
                color: COLORS.purple,
                fontSize: 12,
                fontWeight: '400',
              }}>
              {read ? 'Mark as unread' : 'Mark as read'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              marginLeft: width / 14,
              paddingVertical: 5,
            }}
            onPress={() => {
              {
                setLoadingModal(true);
                navigation.navigate('Dashboard');
              }
            }}>
            <Text
              style={{
                color: COLORS.purple,
                fontSize: 12,
                fontWeight: '400',
              }}>
              Remind me after 1 hour
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

export default NotificationSection;
