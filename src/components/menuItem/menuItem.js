import React from 'react';
import {Image, Text, TouchableOpacity} from 'react-native';
import styles from './styles';

const MenuItem = ({title, removeArrow, opacityStyle, onPress}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        ...styles.opacity,
        ...opacityStyle,
      }}>
      <Text style={styles.text}>{title}</Text>

      {removeArrow ? null : (
        <Image
          source={require('../../../assets/images/rightArrow.png')}></Image>
      )}
    </TouchableOpacity>
  );
};

export default MenuItem;
