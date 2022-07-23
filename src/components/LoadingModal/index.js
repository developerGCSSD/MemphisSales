import React from 'react';
import { ActivityIndicator } from 'react-native';
import Modal from 'react-native-modal';
import { COLORS } from '../../res/colors';
import styles from './styles';

const LoadingModal = ({ isVisible }) => {

  return (
    <Modal isVisible={isVisible} backdropOpacity={0.2} >
      <ActivityIndicator
        style={styles.activityIndicator}
        color={COLORS.orange}
        size="large"
      />
    </Modal >
  )

};

export default LoadingModal;
