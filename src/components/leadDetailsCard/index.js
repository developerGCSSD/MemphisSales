import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';

const LeadDetailsCard = ({
  email,
  arrival,
  tag,
  world,
  flag,
  onPress,
  saleName,
  time,
  submmitDate,
  submmitTime,
  status,
  statusColor,
  overdue,
  overdueColor,
}) => {
  const rowItem = (image, text) => (
    <View style={styles.rowItemView}>
      {image == 'Status' || image == 'Overdue' ? (
        <View
          style={{
            backgroundColor: image == 'Status' ? statusColor : overdueColor,
            width: 10,
            height: 10,
            borderRadius: 5,
            marginRight: 5,
            top: 3,
          }}></View>
      ) : (
        <Image style={styles.rowItemImage} source={image} />
      )}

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
    <View style={styles.mainView} onPress={onPress}>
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

        {Row(require('../../../assets/images/report.png'), flag)}
      </View>

      <View style={{marginBottom: 10}}>
        <Text style={styles.header}>Activity</Text>

        {Row(
          require('../../../assets/images/user.png'),
          saleName,
          require('../../../assets/images/time.png'),
          time,
        )}
      </View>

      <View style={{marginBottom: 10}}>
        <Text style={styles.header}>Submmited on</Text>

        {Row(
          require('../../../assets/images/calendar.png'),
          submmitDate,
          require('../../../assets/images/time.png'),
          submmitTime,
        )}
      </View>

      <View style={{marginBottom: 10}}>
        <Text style={styles.header}>Status</Text>

        {Row('Status', status)}
        {Row('Overdue', overdue)}
      </View>
    </View>
  );
};

export default LeadDetailsCard;
