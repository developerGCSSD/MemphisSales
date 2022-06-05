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

  shadow: {
    shadowColor: COLORS.darkBlack,
    shadowOffset: {width: 3, height: 3},
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },

  mainView: {
    backgroundColor: COLORS.white,
    borderRadius: 3,
    width: width * 0.9,
    alignSelf: 'center',
    marginTop: 15,
    padding: 10,
  },

  header: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.purple,
    marginBottom: 5,
  },
});

export default styles;
