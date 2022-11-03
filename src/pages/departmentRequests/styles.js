import {StyleSheet, Dimensions, Platform} from 'react-native';
import {COLORS} from '../../res/colors';

const {height} = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.grey,
    flex: 1,
  },

  imageBackground: {
    bottom: Platform.OS == 'android' ? height / 50 : height / 18,
    height: Platform.OS == 'android' ? height / 8 : height / 9.1,
  },

  searchModal: {
    margin: 0,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 10,
  },

  loadingText: {
    color: COLORS.purple,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 5,
  },

  loadingBottomView: {
    marginTop: 10,
    marginBottom: height / 15,
  },

  loadView: {height: height / 2, justifyContent: 'center'},

  emptyView: {
    alignItems: 'center',
    justifyContent: 'center',
    height: height,
  },

  emptyText: {
    color: COLORS.purple,
    fontWeight: '500',
    fontSize: 12,
    bottom: height / 5,
  },
});

export default styles;
