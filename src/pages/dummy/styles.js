import { StyleSheet, Platform, Dimensions } from 'react-native';
import { COLORS } from '../../res/colors';
const { height, width } = Dimensions.get('window');
const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.white,
    flex: 1,
  },

  contentView: {
    height: '70%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  image: {
    width: 315,
    height: 100,
    resizeMode: 'contain',
  },

  imageBackground: {
    marginBottom: height / 30,
    height: Platform.OS == 'android' ? height / 10 : height / 11.5,
  },
  text: {
    fontSize: width * 0.055,
    color: COLORS.black,
    top: height * 0.04,
    paddingHorizontal: width * 0.05,
    textAlign: 'center',
  }
});

export default styles;
