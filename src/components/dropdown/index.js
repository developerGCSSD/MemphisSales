import React from 'react';
import { View, Platform } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import { COLORS } from '../../res/colors';
import styles from './styles';

const Dropdown = ({
  placeholder,
  open,
  value,
  multiple,
  onPress,
  onSelectItem,
  setOpen,
  setValue,
  items,
  zIndex,
  zIndexInverse,
  style,
  dropdownStyle
}) => {
  return (
    <View style={{ ...styles.mainView, ...Platform.OS == 'ios' && { zIndex: zIndex }, ...style }}>
      <DropDownPicker
        placeholder={placeholder}
        placeholderStyle={styles.placeholderText}
        open={open}
        value={value}
        items={items}
        setOpen={setOpen}
        setValue={setValue}
        onPress={onPress}
        onSelectItem={item => {
          if (onSelectItem) onSelectItem(item);
          if (onPress && multiple == false) onPress();
          if (multiple == true) {
            item.map(one => {
              if (one.value == 0) {
                setValue([]);
              }
            });
          }
        }}
        multiple={multiple}
        mode="BADGE"
        badgeColors={[COLORS.blue]}
        badgeTextStyle={{ color: COLORS.white }}
        showBadgeDot={false}
        disableBorderRadius={true}
        textStyle={{ color: COLORS.black }}
        zIndex={zIndex}
        zIndexInverse={zIndexInverse}
        style={{...styles.dropdown,...dropdownStyle}}
        dropDownContainerStyle={styles.dropdownContainer}
        itemSeparator={true}
        itemSeparatorStyle={styles.itemSeparator}
      />
    </View>
  );
};
export default Dropdown;
