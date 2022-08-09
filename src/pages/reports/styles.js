import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');
const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.grey,
    height: height,
  },
});

export default styles;
