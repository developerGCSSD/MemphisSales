import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  shadow: {
    width: '31%',
    shadowColor: COLORS.darkBlack,
    shadowOffset: {width: 1, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },

  opacity: {
    height: height / 8,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
    borderRadius: 3,
    marginBottom: 15,
  },

  countView: {
    bottom: 5,
    zIndex: 1,
    minWidth: '20%',
    backgroundColor: '#D23A3A',
    minHeight: 20,
    borderRadius: 10,
    alignSelf: 'flex-end',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },

  countText: {
    fontSize: 10,
    fontWeight: '500',
    color: COLORS.white,
  },

  mainView: {alignItems: 'center'},

  imageView: {height: '60%', justifyContent: 'center'},

  image: {width: 30, height: 30, resizeMode: 'contain'},

  textView: {height: '40%'},

  text: {
    fontSize: 12,
    fontWeight: '400',
    textAlign: 'center',
  },
});

export default styles;
