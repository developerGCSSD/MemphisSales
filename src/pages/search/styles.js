import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.grey,
    flex: 1,
  },

  imageBackground: {
    bottom: Platform.OS == 'android' ? height / 50 : height / 18,
    height: Platform.OS == 'android' ? height / 8 : height / 9,
  },

  header: {
    marginHorizontal: width / 15,
    color: COLORS.purple,
    marginTop: 5,
    fontSize: 14,
    fontWeight: 'bold',
    bottom: 10,
  },

  text: {color: COLORS.black, fontSize: 12},

  loadView: {height: height / 2, justifyContent: 'center'},

  footerView: {
    marginTop: 10,
    marginBottom: height / 7,
  },

  loadingText: {
    color: COLORS.purple,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 5,
  },

  loadingView: {
    marginTop: 10,
    marginBottom: height / 7,
  },

  emptyView: {
    alignItems: 'center',
    justifyContent: 'center',
    height: height / 2,
  },

  emptyText: {
    color: COLORS.purple,
    fontWeight: '500',
    fontSize: 12,
  },
});

export default styles;
