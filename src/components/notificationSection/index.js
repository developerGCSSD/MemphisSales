import React, {useState} from 'react';
import {Image, Text, View, TouchableOpacity, Dimensions} from 'react-native';
import moment from 'moment';
import LoadingModal from '../loadingModal';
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
  item
}) => {
  const {width} = Dimensions.get('window');
  const [loadingModal, setLoadingModal] = useState(false);
  const time = moment(date);

  return (
    <>
      <TouchableOpacity
      //     onPress={()=>{
      //       navigation?.replace('DashboardStack', {
      //         screen: 'leadDetails',
      //         requestID: "966611",
      //       })
      // }}
        // onPress={()=>console.log("item",item)}
        style={{
          ...styles.mainView,
          ...mainViewStyle,
          backgroundColor: read ? 'white' : COLORS.grey3,
        }}>
        <LoadingModal isVisible={loadingModal} />

        <View style={styles.rowView}>
          <View style={styles.rowView} onPress={onPress}>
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

        <View style={{...styles.rowView, marginTop: 5}}>
          <TouchableOpacity
            style={styles.opacity}
            onPress={() => {
              setLoadingModal(true);
              onPress(0);
            }}>
            <Text style={styles.opacityText}>
              {read ? 'Mark as unread' : 'Mark as read'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              ...styles.opacity,
              marginLeft: width / 14,
            }}
            onPress={() => {
              {
                setLoadingModal(true);
                navigation.navigate('Dashboard');
              }
            }}>
            <Text style={styles.opacityText}>Remind me after 1 hour</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </>
  );
};

export default NotificationSection;
