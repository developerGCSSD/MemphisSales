import {Dimensions, StyleSheet} from 'react-native';
import {COLORS} from '../../res/colors';

const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  opacity: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderBottomColor: COLORS.lightGrey3,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    width: width * 0.9,
    borderBottomWidth: 1,
  },

  text: {color: 'black', fontSize: 14, fontWeight: '400'},
});

export default styles;
