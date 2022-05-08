import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');
const styles = StyleSheet.create({
  rowItemView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
  },

  rowItemImage: {width: 10, height: 10, marginRight: 5},

  rowItemText: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.black,
  },

  rowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 2,
  },

  mainView: {
    width: width * 0.9,
    alignSelf: 'center',
    padding: 10,
  },

  header: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.green,
    marginBottom: 5,
  },
});

export default styles;
