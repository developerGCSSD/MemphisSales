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

  dateViewText: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.black,
    marginBottom: 10,
  },

  dateViewBoldText: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.purple,
    marginBottom: 10,
  },

  contentView: {width: width * 0.9, alignSelf: 'center'},

  view1: {
    borderRadius: 5,
    backgroundColor: COLORS.white,
    width: width / 2.3,
    padding: 10,
    marginTop: 10,
  },

  flatListContentContainer: {
    paddingBottom: height / 4,
    width: width * 0.9,
    alignSelf: 'center',
  },

  flatListView: {
    marginBottom: 15,
  },

  staffName: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.purple,
  },

  flatListText: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.black,
  },

  flatListItemsView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 2,
  },

  noContentView: {
    height: height / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },

  noContentText: {fontSize: 12, color: COLORS.purple, fontWeight: '500'},
});

export default styles;
