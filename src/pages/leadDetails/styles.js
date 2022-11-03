import {StyleSheet, Dimensions, Platform} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  footerView: {marginBottom: height * 0.05},

  mainView: {
    backgroundColor: COLORS.white,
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
    bottom: 6.6,
  },

  imageViewOpacity: {
    alignSelf: 'flex-end',
    position: 'absolute',
    top: height / 17,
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
    height: Platform.OS == 'android' ? height / 9 : height / 9.1,
  },

  messageContainer: {
    height: Platform.OS == 'ios' ? height / 1.5 : height / 1.4,
    paddingBottom: Platform.OS == 'ios' ? 0 : height / 13,
  },

  listView: {
    bottom: Platform.OS == 'ios' ? height / 25 : 0,
    paddingTop: Platform.OS == 'ios' ? 10 : 0,
  },

  composerView: {
    flexDirection: 'row',
    width: width,
    alignItems: 'center',
    position: Platform.OS == 'ios' ? 'absolute' : 'relative',
    top: 0,
    justifyContent: 'space-between',
  },

  composerScrollView: {
    padding: 5,
    minHeight: 50,
    maxHeight: 65,
  },

  composerTextInput: {
    width: '70%',
    color: COLORS.black,
    margin: 0,
    borderWidth: 0,
    minHeight: 50,
    maxHeight: 65,
    top: Platform.OS == 'ios' ? 10 : 0,
    left: 10,
    paddingVertical: 2,
  },

  composerButtonsView: {
    width: '25%',
    alignItems: 'center',
    flexDirection: 'row',
  },

  composerButtonImage: {width: 20, height: 20, resizeMode: 'contain'},

  composerOpacity: {
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  videoOpacity: {
    height: 110,
    borderRadius: 10,
    width: 157,
    marginBottom: 5,
  },

  videoImage: {
    width: '100%',
    height: '100%',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
  },
});

export default styles;
