import {Dimensions, StyleSheet} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  headerView: {
    flexDirection: 'row',
    width: width * 0.9,
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.purple,
    marginLeft: width * 0.05,
    marginBottom: width * 0.02,
  },

  assignOpacity: {
    backgroundColor: COLORS.blue,
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 7,
    borderRadius: 5,
  },

  assignImage: {width: 18, height: 18, marginRight: 10},

  text: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '400',
  },

  actionButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginVertical: 5,
  },

  newReplyOpacity: {
    padding: 7,
    backgroundColor: COLORS.blue,
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: 5,
    width: width * 0.2,
  },

  topTabList: {
    justifyContent: 'space-around',
    paddingVertical: 10,
  },

  topTabText: {fontSize: 12, fontWeight: '400'},
});

export default styles;
