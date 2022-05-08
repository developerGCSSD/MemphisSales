import React from 'react';
import {View, Text} from 'react-native';
import {COLORS} from '../../res/colors';
import styles from './styles';

const AddLead = () => {
  return (
    <View style={styles.mainView}>
      <Text style={{color: COLORS.black}}>AddLead</Text>
    </View>
  );
};

export default AddLead;
