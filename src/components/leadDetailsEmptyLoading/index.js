import React from 'react';
import {ActivityIndicator, Dimensions, Text, View} from 'react-native';
import {COLORS} from '../../res/colors';
import styles from './styles';

export const EmptyLoading = (communicationType, messages, loading) => {
  const {height} = Dimensions.get('window');
  
  return (
    <>
      {loading || !messages || (messages.length > 0 && !messages[type]) ? (
        <View style={styles.loadingView}>
          <ActivityIndicator
            style={{
              marginTop:
                communicationType == 'Email' ? height / 12 : height / 4,
            }}
            color={COLORS.purple}
          />
        </View>
      ) : (
        <View style={styles.noContentView}>
          <Text
            style={{
              ...styles.noContentText,
              marginTop:
                communicationType == 'Email' ? height / 12 : height / 4,
            }}>
            No Content Found
          </Text>
        </View>
      )}
    </>
  );
};
