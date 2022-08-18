import React from 'react';
import {Text, View} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import {COLORS} from '../../res/colors';
import styles from './styles';

const AverageReportItem = ({
  onLayout,
  viewHeight,
  header,
  value,
  confirmed,
  income,
  color,
}) => (
  <DropShadow
    style={{
      shadowColor: COLORS.darkBlack,
      shadowOffset: {width: 1, height: 1},
      shadowOpacity: 0.2,
      shadowRadius: 2,
    }}>
    <View
      style={{
        ...styles.view,
        height: viewHeight,
      }}
      onLayout={event => {
        onLayout(event);
      }}>
      <Text style={styles.text}>{header}</Text>

      <Text
        style={{
          ...styles.text,
          color: color,
          textAlign: 'right',
        }}>
        {value} {confirmed ? '%' : income ?? 'Replies'}
      </Text>
    </View>
  </DropShadow>
);

export default AverageReportItem;
