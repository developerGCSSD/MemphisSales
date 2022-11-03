import {StyleSheet, Dimensions, Platform} from 'react-native';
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

  searchModal: {
    margin: 0,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 10,
  },

  monthlyTotal: {
    marginHorizontal: width / 15,
    color: COLORS.purple,
    marginTop: 5,
    fontSize: 14,
    fontWeight: '500',
    bottom: 10,
  },

  activityIndicator: {marginTop: height / 10},

  flatListFooterView: {
    marginTop: 10,
    marginBottom: height / 7,
  },

  flatListFooterText: {
    color: COLORS.purple,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 5,
  },

  flatListFooterBottomView: {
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
