import React from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import moment from 'moment';
import styles from './styles';

const LeadDetailsCard = ({
  lead,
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
            ...styles.rowItemView2,
            backgroundColor: image == 'Status' ? statusColor : overdueColor,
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
    <View style={styles.mainView}>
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
        )}
      </View>

      <View style={{marginBottom: 10}}>
        <Text style={styles.header}>Activity</Text>

        {Row(
          require('../../../assets/images/user.png'),
          lead.Staff.name,
          require('../../../assets/images/time.png'),
          moment(lead.Request.last_message_time).fromNow(),
        )}
      </View>

      <View style={{marginBottom: 10}}>
        <Text style={styles.header}>Submmited on</Text>

        {Row(
          require('../../../assets/images/calendar.png'),
          moment(lead.Request.created).format('DD MMMM, Y'),
          require('../../../assets/images/time.png'),
          moment(lead.Request.created).format('hh:mm A'),
        )}
      </View>

      <View style={{marginBottom: 10}}>
        <Text style={styles.header}>Status</Text>

        {Row('Status', status, 'Overdue', overdue)}
      </View>
    </View>
  );
};

export default LeadDetailsCard;
