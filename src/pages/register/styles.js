import {StyleSheet, Dimensions, Platform} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  contentView: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  buttonStyle: {
    bottom: height * 0.02,
  },

  scrollView: {
    flexGrow: 1,
    alignItems: 'center',
  },

  input: {
    paddingVertical: Platform.OS == 'android' ? 0 : 7,
  },

  errorText: {
    color: COLORS.red,
    marginTop: 5,
    fontSize: 12,
    width: '90%',
  },

  inputView: {marginTop: height * 0.02},

  imageBackground: {
    bottom: Platform.OS == 'android' ? height / 50 : height / 18,
    height: Platform.OS == 'android' ? height / 8 : height / 9,
  },

  phoneInputContainer: {
    width: '92%',
    borderBottomWidth: 0.4,
    borderBottomColor: COLORS.lightGrey1,
    marginTop: 10,
  },

  phoneInputTextContainer: {
    backgroundColor: 'transparent',
    paddingVertical: 0,
    marginBottom: 2,
    right: width / 15,
  },

  phoneInputTextInput: {
    padding: 0,
    color: COLORS.black,
    fontSize: 14,
    fontWeight: '400',
  },

  countryPickerButton: {
    right: 12,
    bottom: 3,
  },

  phoneInputCodeText: {
    color: COLORS.black,
    fontSize: 14,
    fontWeight: '400',
  },

  toastOffset: height / 9,
});

export default styles;
