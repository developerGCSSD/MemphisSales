import React from 'react';
import { View, TouchableOpacity, Text, Image, Dimensions } from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import { COLORS } from '../../res/colors';
import styles from './styles';

const Card = ({ color, text, count, onPress, image, disabled, cardStyles, countStyles }) => {
  const { width, height } = Dimensions.get('window');

  return (
    <DropShadow
      style={{
        ...styles.shadow,
        shadowOpacity: disabled ? 0.1 : 0.2,
      }}>
      {count && disabled == false ? (
        <View style={{ ...styles.countView, ...countStyles }}>
          <Text style={styles.countText}>{count}</Text>
        </View>
      ) : null}

      <TouchableOpacity
        disabled={disabled}
        onPress={onPress}
        style={{
          ...styles.opacity,
          backgroundColor: color == COLORS.blue ? COLORS.white : '#F5F5F5',
          marginTop: count && !disabled ? 0 : height / 40,
          ...cardStyles
        }}>
        <View style={{ height: '60%', justifyContent: 'center' }}>
          <Image style={{ width: 30, height: 30 }} source={image}></Image>
        </View>

        <View style={{ height: '40%' }}>
          <Text
            style={{
              ...styles.text,
              color: disabled ? 'rgba(0,0,0,0.2)' : color,
            }}>
            {text}
          </Text>
        </View>
      </TouchableOpacity>
    </DropShadow>
  );
};

export default Card;
