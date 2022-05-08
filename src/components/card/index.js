import React from 'react';
import {TouchableOpacity, Text} from 'react-native';
import styles from './styles';

const Card = ({color, text, onPress}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{backgroundColor: color, ...styles.opacity}}>
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

export default Card;
