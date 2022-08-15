import { Dimensions, StyleSheet } from 'react-native';
import { COLORS } from '../../res/colors';

const { width, height } = Dimensions.get('window');
const styles = StyleSheet.create({
  mainView: {
    flexDirection: 'row',
    width: width * 0.9,
    borderWidth: 1,
    borderColor: COLORS.lightGrey1,
    borderRadius: 5,
    marginBottom: 10,
  },

  textInput: {
    width: '90%',
    height: 50,
    fontSize: 14,
    fontWeight: '400',
    color: COLORS.grey1,
    padding: 10,
  },

  view: { width: '10%', justifyContent: 'center', alignItems: 'center' },

  image: { width: 20, height: 20, right: 5 },

  opacity: { width: '10%', justifyContent: 'center', alignItems: 'center' },
});

export default styles;
