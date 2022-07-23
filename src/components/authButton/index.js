import React from 'react';
import { Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { COLORS } from '../../res/colors';
import styles from './styles';

const AuthButton = ({ title, onPress, buttonStyle, textStyle, loading }) => {
  return (
    <TouchableOpacity
      disabled={loading}
      style={{
        ...styles.opacity,
        backgroundColor: loading ? COLORS.darkGrey : COLORS.lightPurple,
        ...buttonStyle,
      }}
      onPress={onPress}>
      {loading ? (
        <ActivityIndicator color={COLORS.white} />
      ) : (
        <Text style={{ ...styles.text, ...textStyle }}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default AuthButton;
