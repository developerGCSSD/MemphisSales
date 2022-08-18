import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.grey,
    flex: 1,
  },

  activityIndicator: {marginTop: height / 3.5},

  contentView: {width: width * 0.9, alignSelf: 'center'},

  dateView: {flexDirection: 'row', marginBottom: 5},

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

  itemsView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  itemsView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  dropShadowView: {
    borderRadius: 5,
    backgroundColor: COLORS.white,
    width: width / 2.3,
    padding: 10,
    marginTop: 10,
  },

  averageHeader: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.purple,
    marginTop: 20,
  },

  averageView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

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
