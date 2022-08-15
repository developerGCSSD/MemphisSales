import React from 'react';
import {Dimensions, Image, Text, TouchableOpacity} from 'react-native';
import {COLORS} from '../../res/colors';

const MenuItem = ({title, removeArrow, opacityStyle, onPress}) => {
  const {width, height} = Dimensions.get('window');

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        flexDirection: 'row',
        backgroundColor: COLORS.white,
        borderBottomColor: COLORS.lightGrey3,
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 15,
        width: width * 0.9,
        borderBottomWidth: 1,
        ...opacityStyle,
      }}>
      <Text style={{color: 'black', fontSize: 14, fontWeight: '400'}}>
        {title}
      </Text>

      {removeArrow ? null : (
        <Image
          source={require('../../../assets/images/rightArrow.png')}></Image>
      )}
    </TouchableOpacity>
  );
};

export default MenuItem;
