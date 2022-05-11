import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');
const styles = StyleSheet.create({
  rowItemView: {
    flexDirection: 'row',
    width: '50%',
  },

  rowItemImage: {width: 10, height: 10, marginRight: 5, marginTop: 3},

  rowItemText: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.black,
    width: '85%',
  },

  rowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },

  mainView: {
    backgroundColor: 'rgba(38, 194, 129, 0.03)',
    borderColor: 'rgba(38, 194, 129, 0.2)',
    borderWidth: 1,
    borderRadius: 3,
    width: width * 0.9,
    alignSelf: 'center',
    marginTop: 10,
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
