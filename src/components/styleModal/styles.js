import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: {
    maxHeight: height / 2,
    width: width / 1.5,
    alignSelf: 'center',
  },

  headerView: {
    borderTopEndRadius: 5,
    borderTopStartRadius: 5,
    backgroundColor: COLORS.purple,
    paddingVertical: 15,
  },

  header: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.white,
    marginLeft: 10,
  },

  flatList: {alignSelf: 'center', width: width / 1.5},

  opacity: {
    width: '100%',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderBottomColor: '#dcdcdc',
    borderBottomWidth: 1,
  },
});

export default styles;
