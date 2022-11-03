import {Dimensions, StyleSheet} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.grey,
    flex: 1,
    alignItems: 'center',
  },

  imageBackground: {
    bottom: Platform.OS == 'android' ? height / 50 : height / 18,
    height: Platform.OS == 'android' ? height / 8 : height / 9.1,
  },

  loadingView: {justifyContent: 'center'},

  activityIndicator: {marginTop: height / 3.5},

  contentView: {width: width * 0.9},

  view: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  text: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.black,
    top: 2,
  },

  inputView: {width: '75%'},

  input: {width: '100%'},

  dropdown: {
    width: '75%',
  },

  errorText: {
    color: COLORS.red,
    fontSize: 12,
    marginLeft: width / 4.2,
    bottom: 7,
  },

  opacity: {
    minWidth: 70,
    backgroundColor: COLORS.darkBlue,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginTop: height / 20,
    zIndex: -1,
  },

  opacityText: {color: 'white', fontSize: 12, fontWeight: '400'},
});

export default styles;
