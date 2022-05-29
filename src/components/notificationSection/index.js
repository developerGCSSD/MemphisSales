import React from 'react';
import { Image, Text, View, TouchableOpacity } from 'react-native';
import moment from 'moment';
import { COLORS } from '../../res/colors';
import styles from './styles';

const NotificationSection = ({
  title,
  date,
  image,
  imageUrl,
  mainViewStyle,
  onPress,
  read,
}) => {
  const time = moment(date);
  return (
    <View
      style={{
        ...styles.mainView,
        ...mainViewStyle,
        backgroundColor: read ? 'white' : COLORS.grey3,
      }}>
      <TouchableOpacity style={{ flexDirection: 'row' }} onPress={onPress}>
        <Image
          style={styles.image}
          source={imageUrl ? { uri: imageUrl } : image}
        />

        <View style={styles.view}>
          <Text style={styles.text1}>{title}</Text>

          <Text style={styles.text2}>
            {`${time.format('MMM DD')} at ${time.format('h:mm A')}`}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default NotificationSection;
