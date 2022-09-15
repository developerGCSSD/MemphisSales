import React from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import moment from 'moment';
import {hideEmail} from '../../res/Methods';
import styles from './styles';

const LeadCard = ({
  lead,
  type,
  department,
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

  const Row = (image1, text1, image2, text2, viewStyle) => (
    <View style={{...styles.rowView, ...viewStyle}}>
      {rowItem(image1, text1)}
      {rowItem(image2, text2)}
    </View>
  );

  const name = lead.Client.first_name || lead.Client.last_name;

  return (
    <DropShadow style={styles.shadow}>
      <TouchableOpacity
        style={{...styles.mainView, ...viewStyle}}
        onPress={onPress}>
        <View style={styles.buttonsView}>
          {(type == 2 || type == 6) && !department ? (
            <TouchableOpacity
              style={{...styles.assignOpacity, marginRight: 5}}
              onPress={onReplyPress}>
              <Image
                style={styles.replyImage}
                source={require('../../../assets/images/whiteReply.png')}></Image>

              <Text style={styles.newReplyText}>Reply</Text>
            </TouchableOpacity>
          ) : null}

          {assignPermission == 1 ? (
            <TouchableOpacity
              style={styles.assignOpacity}
              onPress={onAssignmentPress}>
              <Image
                style={styles.assignImage}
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

        <Text style={styles.header}>Client Details</Text>

        {Row(
          require('../../../assets/images/user.png'),
          lead.Client.name
            ? lead.Client.name
            : name
            ? `${lead.Client.first_name ?? ''} ${lead.Client.last_name ?? ''}`
            : hideEmail(lead.Client?.email),
          require('../../../assets/images/calendar.png'),
          moment(new Date(lead?.Request?.arrival_date))?.format('DD MMMM, Y'),
          {marginBottom: 10},
        )}

        <Text style={styles.header}>Lead Details</Text>

        {Row(
          require('../../../assets/images/tag.png'),
          lead.Department.name,
          require('../../../assets/images/world.png'),
          lead.Source.source,
        )}

        {type == 1 || type == 400 || type == 500
          ? Row(
              require('../../../assets/images/report.png'),
              lead?.Client?.Country?.nationality,
              require('../../../assets/images/check.png'),
              lead?.OperationFile?.file_no,
            )
          : Row(
              require('../../../assets/images/report.png'),
              lead?.Client?.Country?.nationality,
              require('../../../assets/images/info.png'),
              lead?.Request?.id,
            )}
      </TouchableOpacity>
    </DropShadow>
  );
};

export default LeadCard;
