import {StyleSheet} from 'react-native';
import {COLORS} from '../../res/colors';

const styles = StyleSheet.create({
  loadingView: {justifyContent: 'center'},

  noContentView: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  noContentText: {
    color: COLORS.purple,
    fontWeight: '500',
    fontSize: 12,
  },
});

export default styles;
