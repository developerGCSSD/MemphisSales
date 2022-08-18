import React from 'react';
import {View, ActivityIndicator} from 'react-native';
import {COLORS} from '../../res/colors';
import styles from './styles';

export default function LoadingView({color}) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="small" color={color || COLORS.purple} />
    </View>
  );
}
