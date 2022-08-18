import {Dimensions, StyleSheet} from 'react-native';
import {COLORS} from '../../res/colors';

const {height} = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.grey,
    height: height,
    alignItems: 'center',
  },

  noContentView: {
    height: height / 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },

  noContentText: {fontSize: 12, color: COLORS.purple, fontWeight: '500'},
});

export default styles;
