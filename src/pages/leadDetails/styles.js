import {StyleSheet, Dimensions} from 'react-native';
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

  footerView: {marginBottom: height * 0.05},

  loadingView: {justifyContent: 'center'},

  noContentView: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  noContentText: {
    color: COLORS.purple,
    fontWeight: '500',
    fontSize: 12,
  },

  mainView: {
    backgroundColor: COLORS.grey,
    flex: 1,
  },

  alertContent: {width: width * 0.75, height: 100},

  alertConfirmButton: {
    minWidth: 70,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },

  alertConfirmButtonText: {alignSelf: 'center', fontSize: 12},

  cardsView: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: width * 0.95,
    alignSelf: 'center',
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

  card: {
    height: height * 0.1,
    width: width * 0.28,
    marginTop: height / 40,
  },

  flatList: {
    width: '95%',
    alignSelf: 'center',
    zIndex: -1,
  },

  imageViewModal: {
    height: height,
    alignItems: 'center',
    justifyContent: 'center',
  },

  imageViewSafeArea: {
    backgroundColor: 'rgba(0,0,0,0.8)',
    height: height,
    width: width,
    alignItems: 'center',
  },

  imageViewOpacity: {
    alignSelf: 'flex-end',
    position: 'absolute',
    top: Platform.OS === 'android' ? 15 : 30,
    right: 20,
    zIndex: 1,
  },

  imageViewImage: {width: 20, height: 20},

  videoViewImage: {
    backgroundColor: 'black',
    width: width * 0.95,
    alignSelf: 'center',
    borderRadius: 10,
    bottom: height / 20,
  },

  loadingView: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalView: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 10,
  },

  chooseOpacity: {
    backgroundColor: COLORS.blue,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    alignSelf: 'center',
    marginTop: height / 25,
  },

  chooseText: {color: COLORS.white, fontSize: 12, fontWeight: '400'},

  imageBackground: {
    marginBottom: height / 30,
    height: Platform.OS == 'android' ? height / 10 : height / 11.5,
  },
});

export default styles;
