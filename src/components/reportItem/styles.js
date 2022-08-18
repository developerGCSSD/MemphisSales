import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  rowView: {
    flexDirection: 'row',
  },

  view2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  view3: {flexDirection: 'row', marginTop: 5},

  text1: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.black,
  },

  text2: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.blue,
    marginLeft: 5,
  },

  boldText: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.blue,
  },
});

export default styles;
