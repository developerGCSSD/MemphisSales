import React from 'react';
import {Text, TouchableOpacity, ActivityIndicator} from 'react-native';
import {COLORS} from '../../res/colors';
import styles from './styles';

const AuthButton = ({title, onPress, buttonStyle, loading}) => {
  return (
    <TouchableOpacity
      disabled={loading}
      style={{
        ...styles.opacity,
        ...buttonStyle,
        backgroundColor: loading ? COLORS.darkGrey : COLORS.lightPurple,
      }}
      onPress={onPress}>
      {loading ? (
        <ActivityIndicator color={COLORS.white} />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default AuthButton;
