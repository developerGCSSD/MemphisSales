import React from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import moment from 'moment';
import styles from './styles';

const LeadCard = ({
  lead,
  type,
  assignPermission,
  onPress,
  onAssignmentPress,
  onReplyPress,
  viewStyle,
}) => {
  const rowItem = (image, text) => (
    <View style={styles.rowItemView}>
      <Image style={styles.rowItemImage} source={image} />

      <Text numberOfLines={1} style={styles.rowItemText}>
        {text}
      </Text>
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
          <View style={{flexDirection: 'row', alignSelf: 'flex-end'}}>
            {type == 2 || type == 6 ? (
              <TouchableOpacity
                style={{...styles.assignOpacity, marginRight: 5}}
                onPress={onReplyPress}>
                <Image
                  style={{width: 15, height: 15, marginRight: 10}}
                  source={require('../../../assets/images/whiteReply.png')}></Image>
                <Text style={styles.newReplyText}>Reply</Text>
              </TouchableOpacity>
            ) : null}

            {assignPermission == 1 ? (
              <TouchableOpacity
                style={styles.assignOpacity}
                onPress={onAssignmentPress}>
                <Image
                  style={{width: 18, height: 18, marginRight: 10}}
                  source={
                    type == 40 || lead?.Request?.staff_id == null
                      ? require('../../../assets/images/assign.png')
                      : require('../../../assets/images/whiteDelegate.png')
                  }></Image>
                <Text style={styles.newReplyText}>
                  {type == 40 || lead?.Request?.staff_id == null
                    ? 'Assign'
                    : 'Delegate'}
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>

          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <Text style={styles.header}>Client Details</Text>
          </View>

          {Row(
            require('../../../assets/images/user.png'),
            lead.Client?.email,
            require('../../../assets/images/calendar.png'),
            moment(new Date(lead?.Request?.arrival_date))?.format('DD MMMM, Y'),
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
            lead?.Client?.Country?.nationality,
            require('../../../assets/images/info.png'),
            lead?.Request?.id,
          )}
        </View>
      </TouchableOpacity>
    </DropShadow>
  );
};

export default LeadCard;
