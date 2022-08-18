import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  view1: {
    borderRadius: 5,
    backgroundColor: COLORS.white,
    width: width * 0.4,
    padding: 10,
    marginTop: 10,
  },

  view2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  text: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.black,
  },
});

export default styles;
