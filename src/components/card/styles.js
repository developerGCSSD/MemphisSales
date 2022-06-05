import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  shadow: {
    flexDirection: 'row',
    width: width * 0.45,
    justifyContent: 'space-between',
    shadowColor: COLORS.darkBlack,
    shadowOffset: {width: 5, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },

  opacity: {
    padding: 5,
    paddingVertical: 15,
    borderRadius: 3,
    width: '100%',
  },

  text: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.white,
    alignSelf: 'center',
  },
});

export default styles;
