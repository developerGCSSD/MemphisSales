import React from 'react';
import {View, Text, Image, TouchableOpacity, Dimensions} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import moment from 'moment';
import styles from './styles';
import {COLORS} from '../../res/colors';

const LeadCard = ({lead, onPress, onAssignmentPress, viewStyle}) => {
  const {width, height} = Dimensions.get('window');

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
            lead.Client.email,
            require('../../../assets/images/calendar.png'),
            moment(new Date(lead.Request.arrival_date)).format('DD MMMM, Y'),
          )}
        </View>

        <View style={{marginBottom: 10}}>
          <Text style={styles.header}>Lead Details</Text>

          {Row(
            require('../../../assets/images/tag.png'),
            lead.Department.name,
            require('../../../assets/images/world.png'),
            lead.Source.source,
          )}

          {Row(
            require('../../../assets/images/report.png'),
            lead.Client?.Country?.nationality,
            require('../../../assets/images/info.png'),
            lead.Request.id,
          )}
        </View>

        <TouchableOpacity
          style={styles.newReplyOpacity}
          onPress={onAssignmentPress}>
          <Text style={styles.newReplyText}>Assignments</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    </DropShadow>
  );
};

export default LeadCard;
