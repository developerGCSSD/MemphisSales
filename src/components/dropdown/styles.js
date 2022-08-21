import { StyleSheet, Dimensions, Platform } from 'react-native';
import { COLORS } from '../../res/colors';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: { width: width * 0.9 },

  placeholderText: {
    fontSize: 14,
    fontWeight: '400',
    color: COLORS.lightGrey2,
  },

  dropdown: {
    borderWidth: 0,
    width: '100%',
    borderRadius: 0,
    borderBottomColor: COLORS.lightGrey3,
    borderBottomWidth: 1,
    paddingHorizontal: 5,
    paddingVertical: 6,
    minHeight: 30,
    backgroundColor: 'transparent',
  },

  dropdownContainer: { borderColor: COLORS.lightGrey3 },

  itemSeparator: { backgroundColor: COLORS.lightGrey3, height: 1 },
});

export const dropDownZIndex = (zIndex) => Platform.OS == 'ios' && { zIndex: zIndex }
export default styles;
