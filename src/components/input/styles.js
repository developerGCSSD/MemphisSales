import {Platform, StyleSheet} from 'react-native';
import {COLORS} from '../../res/colors';

const styles = StyleSheet.create({
  mainView: {
    width: '92%',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGrey1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  textInput: {
    paddingVertical: Platform.OS == 'android' ? 0 : 5,
    fontSize: 14,
    fontWeight: '400',
    color: COLORS.black,
    width: '90%',
  },

  opacity: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {width: 15, height: 15, resizeMode: 'contain'},
});

export default styles;
