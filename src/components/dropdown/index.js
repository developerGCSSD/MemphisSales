import React from 'react';
import { Dimensions, View } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
<<<<<<< HEAD
import {COLORS} from '../../res/colors';
import styles from './styles';

=======
import { COLORS } from '../../res/colors';
>>>>>>> finalDesign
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
}) => {
<<<<<<< HEAD
  const {width} = Dimensions.get('window');
=======
  const { width, height } = Dimensions.get('window');
>>>>>>> finalDesign
  return (
    <View style={{ width: width * 0.9, zIndex: zIndex, ...style }}>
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
<<<<<<< HEAD
        style={styles.dropdown}
        dropDownContainerStyle={styles.dropdownContainer}
        itemSeparator={true}
        itemSeparatorStyle={styles.itemSeparator}
=======
        style={{
          borderWidth: 0,
          width: '100%',
          borderRadius: 0,
          borderBottomColor: COLORS.lightGrey3,
          borderBottomWidth: 1,
          paddingHorizontal: 5,
          paddingVertical: 6,
          minHeight: 30,
          backgroundColor: 'transparent',
        }}
        dropDownContainerStyle={{ borderColor: COLORS.lightGrey3 }}
        itemSeparator={true}
        itemSeparatorStyle={{ backgroundColor: COLORS.lightGrey3, height: 1 }}
>>>>>>> finalDesign
      />
    </View>
  );
};
export default Dropdown;
