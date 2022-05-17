import React from 'react';
import {View, Text, FlatList, TouchableOpacity, Dimensions} from 'react-native';
import Modal from 'react-native-modal';
import {COLORS} from '../../res/colors';
import styles from './styles';

const StyleModal = ({
  modalVisible,
  closeModal,
  header,
  data,
  listText,
  isSelected,
  onPress,
}) => {
  const {width, height} = Dimensions.get('window');

  return (
    <Modal onBackdropPress={closeModal} isVisible={modalVisible}>
      <View
        style={{
          maxHeight: height / 2,
          width: width / 1.5,
          alignSelf: 'center',
        }}>
        <View
          style={{
            borderTopEndRadius: 5,
            borderTopStartRadius: 5,
            backgroundColor: COLORS.orange,
            paddingVertical: 15,
          }}>
          <Text
            style={{
              fontSize: 12,
              fontWeight: '500',
              color: COLORS.black,
              marginLeft: 10,
            }}>
            {header}
          </Text>
        </View>

        <FlatList
          style={{alignSelf: 'center', width: width / 1.5}}
          data={data}
          renderItem={({item, index}) => (
            <TouchableOpacity
              style={{
                backgroundColor: isSelected(item) ? '#dcdcdc' : COLORS.white,
                width: '100%',
                paddingVertical: 5,
                paddingHorizontal: 10,
                borderBottomColor: '#dcdcdc',
                borderBottomWidth: 1,
                borderBottomEndRadius: index == data.length - 1 ? 5 : 0,
                borderBottomStartRadius: index == data.length - 1 ? 5 : 0,
              }}
              onPress={() => onPress(item)}>
              <Text
                style={{
                  fontSize: item.size ?? 12,
                  color: item.settingColor ?? COLORS.black,
                }}>
                {listText(item)}
              </Text>
            </TouchableOpacity>
          )}></FlatList>
      </View>
    </Modal>
  );
};

export default StyleModal;
