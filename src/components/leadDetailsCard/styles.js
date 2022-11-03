import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  rowItemView: {
    flexDirection: 'row',
    width: '50%',
  },

  rowItemView2: {
    width: 10,
    height: 10,
    borderRadius: 10,
    marginRight: 5,
    top: 3,
  },

  rowItemImage: {
    width: 10,
    height: 10,
    marginRight: 5,
    top: 3
  },

  rowItemText: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.black,
    width: '90%',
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

  view: {marginBottom: 10},

  header: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.purple,
    marginBottom: 5,
  },
});

export default styles;
