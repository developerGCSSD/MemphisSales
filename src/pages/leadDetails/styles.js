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
    width: width * 0.9,
    alignSelf: 'center',
  },

  topTabList: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    padding: 10,
  },

  topTabText: { fontSize: 12, fontWeight: '400' },

  newReplyOpacity: {
    padding: 8,
    backgroundColor: COLORS.blue,
    alignItems: 'center',
    marginTop: 10,
    alignSelf: 'flex-start',
    borderRadius: 5,
    marginLeft: width / 20,
  },

  assginOpacity: {
    backgroundColor: COLORS.blue,
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 8,
    borderRadius: 5,
  },

  newReplyText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '400',
  },

  loadingView: { paddingTop: height / 10, justifyContent: 'center' },

  flatList: {
    width: '95%',
    alignSelf: 'center',
  },

  flatListView: {
    borderColor: COLORS.lightGrey3,
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginBottom: 7,
    paddingVertical: 5,
  },

  replyOpacity: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '10%',
  },

  arrowImage: { width: 16, height: 16 },

  quesOpacity: {
    backgroundColor: COLORS.grey,
    padding: 10,
  },

  view: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },

  salesName: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.black,
  },

  msgName: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.purple,
  },

  msgDate: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.grey1,
    textAlign: 'justify',
  },

  noContentView: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: height / 10,
  },

  noContentText: {
    color: COLORS.purple,
    fontWeight: '500',
    fontSize: 12,
  },

  actionButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  }
});

export default styles;
