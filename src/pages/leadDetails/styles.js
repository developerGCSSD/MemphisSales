import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../res/colors';

const { width, height } = Dimensions.get('window');
const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.grey,
    flex: 1,
  },

  headerText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.purple,
    marginLeft: width * 0.05,
    marginBottom: width * 0.02,
  },

  alertContent: {width: width * 0.75, height: 100},

  alertConfirmButton: {
    minWidth: 70,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },

  alertConfirmButtonText: {alignSelf: 'center', fontSize: 12},

  topTabList: {
    // flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    padding: 10,
  },

  topTabText: {fontSize: 12, fontWeight: '400'},

  newReplyOpacity: {
    padding: 7,
    backgroundColor: COLORS.blue,
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: 5,
    width: width * 0.2,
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

  newReplyText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '400',
  },

  loadingView: {paddingVertical: height / 10, justifyContent: 'center'},

  flatList: {
    width: '95%',
    alignSelf: 'center',
  },
  noContentView: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: height / 8,
  },

  noContentText: {
    color: COLORS.purple,
    fontWeight: '500',
    fontSize: 12,
  },

  actionButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginVertical: 5,
  },

  cardsView: {
    flexGrow: 1,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: width * 0.95,
    alignSelf: 'center',
  },

  card: {
    height: height * 0.1,
    width: width * 0.28,
    marginTop: height / 40,
  },

  cardLatestMessageHint: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.blue,
    top: 5,
    left: 5,
    width: 8,
    height: 8,
    borderRadius: 8 / 2,
    minWidth: 'auto',
    minHeight: 'auto',
    paddingHorizontal: 1,
  },
});

export default styles;
