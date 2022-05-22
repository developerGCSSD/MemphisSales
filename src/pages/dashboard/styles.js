import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');
const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.white,
    flex: 1,
  },

  cardsMainView: {alignItems: 'center'},

  cardsView: {
    flexDirection: 'row',
    width: width * 0.95,
    justifyContent: 'space-between',
  },

  headerView: {
    flexDirection: 'row',
    width: width * 0.9,
    alignSelf: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },

  header: {fontSize: 14, fontWeight: '700', color: COLORS.blue1},

  loadView: {height: height / 2, justifyContent: 'center'},

  emptyView: {
    alignItems: 'center',
    justifyContent: 'center',
    height: height / 2,
  },

  emptyText: {
    color: COLORS.green,
    fontWeight: '500',
    fontSize: 12,
  },
});

export default styles;
