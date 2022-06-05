import React from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import styles from './styles';

const LeadCard = ({
  email,
  arrival,
  tag,
  world,
  flag,
  id,
  onPress,
  viewStyle,
}) => {
  const rowItem = (image, text) => (
    <View style={styles.rowItemView}>
      <Image style={styles.rowItemImage} source={image} />

      <Text style={styles.rowItemText}>{text}</Text>
    </View>
  );

  const Row = (image1, text1, image2, text2) => (
    <View style={styles.rowView}>
      {rowItem(image1, text1)}
      {rowItem(image2, text2)}
    </View>
  );

  return (
    <DropShadow style={styles.shadow}>
      <TouchableOpacity
        style={{...styles.mainView, ...viewStyle}}
        onPress={onPress}>
        <View style={{marginBottom: 10}}>
          <Text style={styles.header}>Client Details</Text>

          {Row(
            require('../../../assets/images/user.png'),
            email,
            require('../../../assets/images/calendar.png'),
            arrival,
          )}
        </View>

        <View style={{marginBottom: 10}}>
          <Text style={styles.header}>Lead Details</Text>

          {Row(
            require('../../../assets/images/tag.png'),
            tag,
            require('../../../assets/images/world.png'),
            world,
          )}

          {Row(
            require('../../../assets/images/report.png'),
            flag,
            require('../../../assets/images/info.png'),
            id,
          )}
        </View>
      </TouchableOpacity>
    </DropShadow>
  );
};

export default LeadCard;
