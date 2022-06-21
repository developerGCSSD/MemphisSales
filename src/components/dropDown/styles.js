import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');
const styles = StyleSheet.create({
  mainView: {
    width: width * 0.9,
    backgroundColor: 'transparent',
    marginTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGrey3,
    paddingBottom: 5,
    alignItems: 'center',
  },

  selectedText: {
    fontSize: 14,
    color: COLORS.black,
    fontWeight: '400',
  },

  placeholderText: {
    fontSize: 14,
    fontWeight: '400',
    color: COLORS.lightGrey2,
  },

  arrowImage: {width: 15, height: 15},

  button: {
    width: width * 0.9,
    height: 20,
    right: 4,
    backgroundColor: 'transparent',
  },

  rowText: {
    textAlign: 'left',
  },
});

export default styles;
