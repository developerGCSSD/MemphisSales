import {StyleSheet, Dimensions, Platform} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.grey,
    height: height,
  },

  imageBackground: {
    marginBottom: height / 30,
    height: Platform.OS == 'android' ? height / 10 : height / 11.5,
  },

  flatList: {alignSelf: 'center', flexGrow: 0},

  flatListContentContainer: {
    width: width * 0.95,
    justifyContent: 'space-between',
    paddingHorizontal: 2,
    marginBottom: 10,
  },

  opacity: {
    height: height / 15,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
    borderRadius: 3,
    marginBottom: 15,
  },

  opacityText: {fontSize: 12, fontWeight: '400', textAlign: 'center'},
});

export default styles;
