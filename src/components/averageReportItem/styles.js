import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  view: {
    justifyContent: 'space-between',
    borderRadius: 5,
    backgroundColor: COLORS.white,
    width: width / 2.3,
    padding: 10,
    marginTop: 10,
  },

  text: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.black,
  },
});

export default styles;
