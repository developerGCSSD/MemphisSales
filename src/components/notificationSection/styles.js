import {Dimensions, StyleSheet} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');
const styles = StyleSheet.create({
  mainView: {
    flexDirection: 'row',
    padding: 20,
    borderBottomColor: COLORS.lightGrey3,
    borderBottomWidth: 1,
    width: width * 0.95,
  },

  image: {width: 35, height: 35, borderRadius: 25},

  view: {width: '90%'},

  text1: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.black,
    textAlign: 'justify',
    marginLeft: 15,
  },

  text2: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.grey1,
    textAlign: 'justify',
    marginLeft: 15,
    marginTop: 5,
    borderBottomWidth: 0,
  },
});

export default styles;
