import React from 'react';
import {View, Text, FlatList, TouchableOpacity, Dimensions} from 'react-native';
import Modal from 'react-native-modal';
import {COLORS} from '../../res/colors';
import Input from '../input';
import styles from './styles';

const AddLinkModal = ({
  modalVisible,
  closeModal,
  onchangeText,
  onchangeLink,
  insertLink,
}) => {
  const {width, height} = Dimensions.get('window');

  const item = (onPress, title, color) => (
    <TouchableOpacity
      onPress={onPress}
      style={{
        width: '50%',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text
        style={{
          fontSize: 14,
          fontWeight: '400',
          color: color ?? COLORS.blue1,
        }}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <Modal onBackdropPress={closeModal} isVisible={modalVisible}>
      <View
        style={{
          backgroundColor: COLORS.white,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 5,
          paddingHorizontal: 20,
          paddingTop: 20,
        }}>
        <Text
          style={{
            fontWeight: 'bold',
            fontSize: 14,
            color: COLORS.blue1,
            alignSelf: 'flex-start',
            marginBottom: 20,
          }}>
          Link
        </Text>

        <Input
          viewStyle={{
            borderWidth: 1,
            borderColor: COLORS.lightGrey1,
            alignSelf: 'center',
            marginBottom: 20,
            width: '100%',
          }}
          inputStyle={{
            width: '100%',
            paddingHorizontal: 10,
            paddingBottom: 5,
          }}
          placeholder={'Text to display'}
          onChangeText={onchangeText}></Input>

        <Input
          viewStyle={{
            borderWidth: 1,
            borderColor: COLORS.lightGrey1,
            alignSelf: 'center',
            width: '100%',
          }}
          inputStyle={{
            paddingHorizontal: 10,
            paddingBottom: 5,
            width: '100%',
          }}
          placeholder={'Link'}
          onChangeText={onchangeLink}></Input>

        <View
          style={{
            height: 1,
            width: width * 0.9,
            backgroundColor: COLORS.lightGrey1,
            marginTop: 30,
          }}></View>

        <View style={{flexDirection: 'row'}}>
          {item(closeModal, 'Cancel', COLORS.darkBlack)}

          <View
            style={{
              height: 50,
              width: 1,
              backgroundColor: COLORS.lightGrey1,
            }}></View>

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
