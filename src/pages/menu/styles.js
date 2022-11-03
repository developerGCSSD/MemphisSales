import {Dimensions, Platform, StyleSheet} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.white,
    flex: 1,
    alignItems: 'center',
  },

  imageBackground: {
    width: width,
    alignItems: 'center',
    padding: 15,
    height: Platform.OS == 'ios' ? height / 6 : height / 7,
    flexDirection: 'row',
    bottom: Platform.OS == 'android' ? 0 : height / 18,
    paddingTop: height / 20,
  },

  rowView: {
    flexDirection: 'row',
  },

  backImage: {width: 15, height: 15},

  backText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '400',
    bottom: Platform.OS == 'android' ? 2 : 0,
  },

  profileView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: width / 9,
    width: width * 0.5,
    bottom: Platform.OS == 'android' ? 10 : 0,
  },

  profileImage: {width: 50, height: 50},

  profileName: {
    fontSize: 12,
    color: COLORS.white,
    marginTop: 5,
  },

  scrollView: {
    width: width,
    bottom: Platform.OS == 'ios' ? height / 24 : 0,
    top: Platform.OS == 'ios' ? 0 : height / 50,
  },

  scrollViewContentContainer: {
    alignItems: 'center',
    paddingBottom: height / 12,
  },
});

export default styles;
