import React from 'react';
import {View, Text} from 'react-native';
import {COLORS} from '../../res/colors';
import styles from './styles';

const Profile = () => {
  return (
    <View style={styles.mainView}>
      <Text style={{color: COLORS.black}}>Profile</Text>
    </View>
  );
};

export default Profile;
