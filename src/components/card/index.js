import React from 'react';
import { View, TouchableOpacity, Text, Image, Dimensions } from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import { COLORS } from '../../res/colors';
import styles from './styles';

const Card = ({ color, text, count, onPress, image, cardStyles }) => {
  const { width, height } = Dimensions.get('window');

  return (
    <DropShadow style={styles.shadow}>
      {count ? (
        <View style={styles.countView}>
          <Text style={styles.countText}>{count}</Text>
        </View>
      ) : null}

      <TouchableOpacity
        onPress={onPress}
        style={{
          ...styles.opacity,
          backgroundColor: color == COLORS.blue ? COLORS.white : '#F5F5F5',
          marginTop: count ? 0 : height / 37,
          ...cardStyles
        }}>
        <View style={{ height: '60%', justifyContent: 'center' }}>
          <Image style={{ width: 30, height: 30 }} source={image}></Image>
        </View>

        <View style={{ height: '40%' }}>
          <Text style={{ ...styles.text, color: color }}>{text}</Text>
        </View>
      </TouchableOpacity>
    </DropShadow>
  );
};

export default Card;
