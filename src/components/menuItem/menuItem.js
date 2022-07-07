import React from 'react';
import {Dimensions, Image, Text, TouchableOpacity} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import {COLORS} from '../../res/colors';

const MenuItem = ({title, image, imageStyle, onPress}) => {
  const {width, height} = Dimensions.get('window');

  return (
    <DropShadow
      style={{
        shadowColor: COLORS.darkBlack,
        shadowOffset: {width: 3, height: 3},
        shadowOpacity: 0.2,
        shadowRadius: 3,
      }}>
      <TouchableOpacity
        onPress={onPress}
        style={{
          flexDirection: 'row',
          backgroundColor: COLORS.white,
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingVertical: 15,
          borderRadius: 10,
          width: width * 0.9,
          borderBottomColor: COLORS.lightBlue,
          borderBottomWidth: 1,
          marginBottom: 15,
        }}>
        <Image
          style={{width: 15, height: 15, marginRight: 10, ...imageStyle}}
          source={image}></Image>

        <Text style={{color: 'black'}}>{title}</Text>
      </TouchableOpacity>
    </DropShadow>
  );
};

export default MenuItem;
