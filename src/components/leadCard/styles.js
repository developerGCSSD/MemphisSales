import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  rowItemView: {
    flexDirection: 'row',
    width: '50%',
  },

  rowItemImage: {
    width: 10,
    height: 10,
    marginRight: 5,
    marginTop: 3,
    resizeMode: 'contain',
  },

  rowItemText: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.black,
    width: '85%',
  },

  rowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },

  shadow: {
    shadowColor: COLORS.darkBlack,
    shadowOffset: {width: 1, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },

  newReplyOpacity: {
    backgroundColor: COLORS.blue,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 5,
    marginTop: 5,
  },

  assignOpacity: {
    backgroundColor: COLORS.blue,
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    borderRadius: 5,
    width: width / 4,
    height: height / 22,
  },

  newReplyText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '400',
  },

  mainView: {
    backgroundColor: COLORS.white,
    width: width * 0.9,
    alignSelf: 'center',
    borderRadius: 5,
    paddingVertical: 15,
    padding: 10,
  },

  buttonsView: {flexDirection: 'row', alignSelf: 'flex-end'},

  replyImage: {width: 15, height: 15, marginRight: 10},

  assignImage: {width: 18, height: 18, marginRight: 10},

  header: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.purple,
    marginBottom: 5,
  },
});

export default styles;
