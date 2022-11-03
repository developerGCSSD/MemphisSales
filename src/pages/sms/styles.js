import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.grey,
    flex: 1,
  },

  imageBackground: {
    bottom: Platform.OS == 'android' ? height / 50 : height / 18,
    height: Platform.OS == 'android' ? height / 8 : height / 9,
  },

  scrollView: {alignSelf: 'center', width: width * 0.9},

  contentContainer: {paddingBottom: height / 12},

  text1: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.purple,
  },

  text2: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.black,
  },

  inputView: {
    width: '100%',
    borderColor: COLORS.lightGrey3,
    borderWidth: 1,
    marginTop: 10,
    minHeight: height / 2,
  },

  input: {
    width: '100%',
    height: '100%',
    textAlignVertical: 'top',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },

  errorText: {
    color: COLORS.red,
    fontSize: 12,
    marginTop: 5,
  },

  sendOpacity: {
    padding: 10,
    marginTop: 20,
    margin: 10,
    alignItems: 'center',
    alignSelf: 'flex-end',
    borderRadius: 5,
    minWidth: width / 3.5,
    width: 'auto',
    height: 'auto',
    backgroundColor: COLORS.blue,
  },

  sendText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '400',
  },
});

export default styles;
