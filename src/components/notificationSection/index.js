import React, {useState} from 'react';
import {Image, Text, View, TouchableOpacity, Dimensions} from 'react-native';
import moment from 'moment';
import LoadingModal from '../loadingModal';
import {COLORS} from '../../res/colors';
import styles from './styles';

const NotificationSection = ({item, mainViewStyle, onPress}) => {
  const {width} = Dimensions.get('window');
  const [loadingModal, setLoadingModal] = useState(false);
  const time = moment(item.created);

  return (
    <>
      <TouchableOpacity
        disabled={!item.request_id}
        onPress={() => {
          if (item.request_id) onPress(0, 1);
        }}
        style={{
          ...styles.mainView,
          ...mainViewStyle,
          backgroundColor: item.read ? 'white' : COLORS.grey3,
        }}>
        <LoadingModal isVisible={loadingModal} />

        <View style={styles.rowView}>
          <View style={styles.rowView}>
            <Image
              style={styles.image}
              source={
                item.img_url
                  ? {uri: item.img_url}
                  : require('../../../assets/images/guestImage.png')
              }
            />

            <View style={styles.view}>
              <Text style={styles.text1}>{item.title}</Text>

              <Text style={styles.text2}>
                {`${time.format('MMM DD')} at ${time.format('h:mm A')}`}
              </Text>
            </View>
          </View>
        </View>

        <View style={{...styles.rowView, marginTop: 5}}>
          <TouchableOpacity
            style={styles.opacity}
            onPress={() => {
              setLoadingModal(true);
              onPress(0, 0, () => setLoadingModal(false));
            }}>
            <Text style={styles.opacityText}>
              {item.read ? 'Mark as unread' : 'Mark as read'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            disabled={true}
            style={{
              ...styles.opacity,
              marginLeft: width / 18,
            }}>
            <Text style={styles.opacityText}>Remind me after 1 hour</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </>
  );
};

export default NotificationSection;
