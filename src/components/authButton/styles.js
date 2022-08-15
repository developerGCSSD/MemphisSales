import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');
const styles = StyleSheet.create({
  opacity: {
    width: '90%',
    height: 40,
    marginTop: 50,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  text: {color: COLORS.white, fontSize: 14, fontWeight: '500'},
});

export default styles;
