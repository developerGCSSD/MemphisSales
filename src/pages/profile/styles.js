import {Dimensions, StyleSheet} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.grey,
    flex: 1,
    alignItems: 'center',
  },

  view1: {alignItems: 'center'},

  view1Image: {width: 90, height: 90, borderRadius: 50},

  view1Text1: {
    color: COLORS.black,
    fontSize: 12,
    fontWeight: '500',
    marginTop: 15,
  },

  view1Text2: {
    color: COLORS.grey1,
    fontSize: 12,
    fontWeight: '400',
  },

  view2: {marginTop: height / 20},

  view3: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    //backgroundColor: 'red',
    width: width * 0.9,
    alignItems: 'center',
  },

  header: {
    width: '28%',
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.purple,
    //backgroundColor: 'green',
  },

  inputView: {
    width: '72%',
    marginTop: 5,
    //backgroundColor: 'yellow',
  },

  input: {width: '100%'},
});

export default styles;
