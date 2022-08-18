import React from 'react';
import {Text, View} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import {COLORS} from '../../res/colors';
import styles from './styles';

const OperatorIncomeItem = ({currencyName, currencyValue, color}) => (
  <DropShadow
    style={{
      shadowColor: COLORS.darkBlack,
      shadowOffset: {width: 1, height: 1},
      shadowOpacity: 0.2,
      shadowRadius: 2,
    }}>
    <View style={styles.view1}>
      <View style={styles.view2}>
        <Text style={styles.text}>{currencyName}</Text>

        <Text
          style={{
            ...styles.text,
            color: color,
          }}>
          {currencyValue}
        </Text>
      </View>
    </View>
  </DropShadow>
);

export default OperatorIncomeItem;
