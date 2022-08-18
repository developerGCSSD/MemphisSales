import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.grey,
    flex: 1,
  },

  activityIndicator: {marginTop: height / 3.5},

  dateView: {
    flexDirection: 'row',
    marginBottom: 5,
    width: width * 0.9,
    alignSelf: 'center',
  },

  dateText: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.black,
    marginBottom: 10,
  },

  dateBoldText: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.purple,
    marginBottom: 10,
  },

  flatListView: {
    width: width * 0.9,
    alignSelf: 'center',
    marginBottom: 5,
  },

  dropShadowView: {
    borderRadius: 10,
    backgroundColor: COLORS.white,
    width: width * 0.9,
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginTop: 10,
  },

  staffName: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.purple,
  },

  confirmedFiles: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.black,
  },

  itemsView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  totalView: {
    alignSelf: 'flex-end',
    marginTop: 15,
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.black,
  },

  totalText: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.red,
  },

  noContentView: {
    height: height / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },

  noContentText: {fontSize: 12, color: COLORS.purple, fontWeight: '500'},
});

export default styles;
