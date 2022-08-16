import React from 'react';
import { Dimensions, View } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import { COLORS } from '../../res/colors';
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
  const { width, height } = Dimensions.get('window');
  return (
    <View style={{ width: width * 0.9, zIndex: zIndex, ...style }}>
      <DropDownPicker
        placeholder={placeholder}
        placeholderStyle={{
          fontSize: 14,
          fontWeight: '400',
          color: COLORS.lightGrey2,
        }}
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
            console.log(item);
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
      />
    </View>
  );
};
export default Dropdown;