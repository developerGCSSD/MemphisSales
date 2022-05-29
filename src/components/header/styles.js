import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');
const styles = StyleSheet.create({
  mainView: {
    flexDirection: 'row',
    width: width,
    padding: 5,
    marginTop: 10,
    marginBottom: 20,
  },

  leftOpacity: {
    width: width / 3,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
  },

  image: {width: 20, height: 20},

  countView: {
    bottom: 5,
    left: 12,
    backgroundColor: COLORS.green,
    minHeight: 20,
    minWidth: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },

  countText: {
    fontSize: 10,
    fontWeight: '500',
    color: COLORS.white,
  },

  leftText: {
    color: COLORS.black,
    fontSize: 12,
    fontWeight: '400',
  },

  centerView: {
    width: width / 3,
    alignItems: 'center',
  },

  centerText: {
    color: COLORS.black,
    fontSize: 14,
    fontWeight: '500',
  },

  filterOpacity: {
    width: width / 6,
    alignItems: 'flex-start',
    zIndex: 1,
  },

  rightText: {
    color: COLORS.green,
    fontSize: 14,
    fontWeight: '400',
  },
});

export default styles;
