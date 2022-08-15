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
  onModalHide,
}) => {
  return (
    <Modal
      onBackdropPress={closeModal}
      isVisible={modalVisible}
      onModalHide={onModalHide}>
      <View style={styles.mainView}>
        <View style={styles.headerView}>
          <Text style={styles.header}>{header}</Text>
        </View>

        <FlatList
          style={styles.flatList}
          data={data}
          renderItem={({item, index}) => (
            <TouchableOpacity
              style={{
                ...styles.opacity,
                backgroundColor: isSelected(item) ? '#dcdcdc' : COLORS.white,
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
