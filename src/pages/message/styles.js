import {StyleSheet, Dimensions, Platform} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.white,
    flex: 1,
  },

  imageBackground: {
    marginBottom: height / 30,
    height: Platform.OS == 'android' ? height / 10 : height / 11.5,
  },

  alertContentContainer: {
    maxWidth: '100%',
    width: width * 0.8,
    paddingVertical: 20,
  },

  alertConfirmButton: {
    minWidth: 70,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },

  alertConfirmButtonText: {fontSize: 12},

  textInputView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: width * 0.93,
    alignSelf: 'center',
    justifyContent: 'space-between',
  },

  text: {
    color: COLORS.black,
    fontWeight: '500',
    fontSize: 12,
  },

  inputView: {
    width: '85%',
    borderWidth: 1,
    borderColor: COLORS.lightGrey3,
    alignSelf: 'center',
  },

  input: {
    width: '100%',
    paddingHorizontal: 10,
    paddingBottom: 5,
  },

  addEmailOpacity: {width: '10%', alignItems: 'center'},

  messageView: {
    minHeight: height / 2,
    width: width * 0.93,
    alignSelf: 'center',
    marginTop: 15,
    marginBottom: height / 12,
    borderColor: COLORS.lightGrey3,
    borderWidth: 1,
    padding: 10,
  },

  imageView: {
    width: width * 0.9,
    height: height * 0.5,
    alignSelf: 'center',
    margin: 15,
    resizeMode: 'contain',
  },

  editorView: {
    minHeight: height / 2.2,
    marginTop: 15,
  },

  editor: {
    backgroundColor: COLORS.white,
    placeholderColor: COLORS.lightGrey1,
  },

  editorContainer: {
    backgroundColor: COLORS.white,
    width: width * 0.95,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: COLORS.lightGrey3,
    borderRadius: 5,
  },

  sendOpacity: {
    padding: 10,
    marginTop: 20,
    marginBottom: height / 12,
    margin: 20,
    alignItems: 'center',
    alignSelf: 'flex-end',
    borderRadius: 5,
    minWidth: width / 3.5,
    width: 'auto',
    height: 'auto',
  },

  sendText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '400',
  },

  sendButtonIcon: {
    color: COLORS.white,
    fontSize: width * 0.06,
  },

  errorText: {
    color: COLORS.red,
    fontSize: 12,
    marginTop: 5,
    width: '90%',
    alignSelf: 'center',
  },

  toastOffset: Platform.OS == 'android' ? height / 9 : height / 6.5,

  sendMessageContainer: {
    marginTop: 15,
    alignSelf: 'center',
  },

  linkStyle: {color: '#0000EE'},

  whatsAppEditorContainer: {
    minHeight: height / 2.4,
    paddingTop: 10,
    paddingHorizontal: 10,
    fontSize: 16,
  },

  sendMessageOptions: {
    backgroundColor: '#efefef',
    minHeight: '8%',
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
});

export default styles;
