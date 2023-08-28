import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: {
    flexDirection: 'row',
    width: width,
    padding: 5,
    marginTop: 10,
    marginBottom: 20,
  },

  leftView: {flexDirection: 'row'},

  menuOpacity: {width: width / 7.2, top: 2},

  leftOpacity: {
    width: width / 3,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
  },

  image: {width: 15, height: 15},

  countView: {
    bottom: 5,
    left: 12,
    backgroundColor: '#D23A3A',
    minHeight: 20,
    minWidth: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
    position:"absolute",
    top:8
  },

  countText: {
    fontSize: 10,
    fontWeight: '500',
    color: COLORS.white,
  },

  leftText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '400',
  },

  centerView: {
    width: width / 3,
    alignItems: 'center',
  },

  centerText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '500',
  },

  filterOpacity: {
    width: width / 6,
    alignItems: 'flex-start',
    zIndex: 1,
  },

  rightText: {
    color: COLORS.purple,
    fontSize: 14,
    fontWeight: '400',
  },
});

export default styles;
