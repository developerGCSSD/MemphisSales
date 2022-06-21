import React from 'react';
import {View, Text, TouchableOpacity, Dimensions} from 'react-native';
import Modal from 'react-native-modal';
import Input from '../input';
import {COLORS} from '../../res/colors';
import styles from './styles';

const AddLinkModal = ({
  modalVisible,
  closeModal,
  onchangeText,
  onchangeLink,
  insertLink,
}) => {
  const item = (onPress, title, color) => (
    <TouchableOpacity onPress={onPress} style={styles.itemOpacity}>
      <Text
        style={{
          ...styles.itemText,
          color: color ?? COLORS.purple,
        }}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <Modal onBackdropPress={closeModal} isVisible={modalVisible}>
      <View style={styles.mainView}>
        <Text style={styles.header}>Add Link</Text>

        <Input
          viewStyle={{
            ...styles.inputView,
            marginBottom: 20,
          }}
          inputStyle={styles.input}
          placeholder={'Text to display'}
          onChangeText={onchangeText}></Input>

        <Input
          viewStyle={styles.inputView}
          inputStyle={styles.input}
          placeholder={'Link'}
          onChangeText={onchangeLink}></Input>

        <View style={styles.itemView}></View>

        <View style={{flexDirection: 'row'}}>
          {item(closeModal, 'Cancel', COLORS.darkBlack)}

          <View style={styles.line}></View>

          {item(() => {
            closeModal();
            insertLink();
          }, 'Add')}
        </View>
      </View>
    </Modal>
  );
};

export default AddLinkModal;
