import React from 'react';
import { View, TouchableOpacity, Text, Image } from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import { COLORS } from '../../res/colors';
import styles from './styles';

const Card = ({
  color,
  text,
  count,
  requestCount,
  onPress,
  image,
  disabled,
  cardStyles,
  countStyles,
  mainViewStyles,
  details,
}) => {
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
        {count && disabled != true ? (
          <View style={{ ...styles.countView, ...countStyles }}>
            <Text style={styles.countText}>{count}</Text>
          </View>
        ) : null}

        <View
          style={{
            ...styles.mainView,
            bottom:
              count && disabled != true && !details
                ? 10
                : details && count
                  ? 5
                  : 0,
            ...mainViewStyles
          }}>
          <View style={styles.imageView}>
            <Image style={styles.image} source={image}></Image>
          </View>

          <View style={styles.textView}>
            <Text
              style={{
                ...styles.text,
                color: disabled
                  ? 'rgba(0,0,0,0.2)'
                  : color
                    ? color
                    : COLORS.black,
                fontSize:11    
              }}>
              {text}
            </Text>
              <Text style={{
                  ...styles.text,
                  color: COLORS.blue,
                  marginTop:3
                }}>
                {requestCount}
              </Text>
            
          </View>
        </View>
      </TouchableOpacity>
    </DropShadow>
  );
};

export default Card;
