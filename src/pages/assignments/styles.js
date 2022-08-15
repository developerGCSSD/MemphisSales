import {Dimensions, StyleSheet} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.grey,
    flex: 1,
    alignItems: 'center',
  },

  errorText: {
    color: COLORS.red,
    fontSize: 12,
    marginLeft: width / 4.2,
    bottom: 7,
  },
});

export default styles;
