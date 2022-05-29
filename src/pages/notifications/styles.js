import {Dimensions, StyleSheet} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');
const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.white,
    height: height,
    alignItems: 'center',
  },
});

export default styles;
