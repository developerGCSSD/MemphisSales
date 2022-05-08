import React from 'react';
import {View, Text} from 'react-native';
import {COLORS} from '../../res/colors';
import styles from './styles';

const MyLeads = () => {
  return (
    <View style={styles.mainView}>
      <Text style={{color: COLORS.black}}>MyLeads</Text>
    </View>
  );
};

export default MyLeads;
