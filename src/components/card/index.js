import React from 'react';
import {TouchableOpacity, Text} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import styles from './styles';

const Card = ({color, text, onPress}) => {
  return (
    <DropShadow style={styles.shadow}>
      <TouchableOpacity
        onPress={onPress}
        style={{backgroundColor: color, ...styles.opacity}}>
        <Text style={styles.text}>{text}</Text>
      </TouchableOpacity>
    </DropShadow>
  );
};

export default Card;
