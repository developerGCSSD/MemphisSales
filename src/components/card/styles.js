import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  shadow: {
    width: '30%',
    shadowColor: COLORS.darkBlack,
    shadowOffset: {width: 1, height: 3},
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },

  opacity: {
    height: height/8,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    padding: 5,
    borderRadius: 3,
  },

  text: {
    fontSize: 12,
    fontWeight: '400',
    textAlign: 'center',
  },
});

export default styles;
