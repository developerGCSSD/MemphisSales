import React from 'react';
import { View, TouchableOpacity, Text, Image } from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import { COLORS } from '../../res/colors';
import styles from './styles';

const Card = ({ color, text, count, onPress, image, disabled, cardStyles, countStyles }) => {
  return (
    <DropShadow
      style={{
        ...styles.shadow,
        shadowOpacity: disabled ? 0.1 : 0.2,
      }}>
      <TouchableOpacity
        disabled={disabled}
        onPress={onPress}
        style={{
          ...styles.opacity,
          backgroundColor:
            color == COLORS.blue || !color ? COLORS.white : '#F5F5F5',
          ...cardStyles,
        }}>
        {count && disabled == false ? (
          <View style={{ ...styles.countView, ...countStyles }}>
            <Text style={styles.countText}>{count}</Text>
          </View>
        ) : null}

        <View style={{ alignItems: 'center', top: count || !disabled ? 0 : 10 }}>
          <View style={{ height: '60%', justifyContent: 'center' }}>
            <Image
              style={{ width: 30, height: 30, resizeMode: 'contain' }}
              source={image}></Image>
          </View>

          <View style={{ height: '40%' }}>
            <Text
              style={{
                ...styles.text,
                color: disabled
                  ? 'rgba(0,0,0,0.2)'
                  : color
                    ? color
                    : COLORS.black,
              }}>
              {text}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </DropShadow>
  );
};

export default Card;
