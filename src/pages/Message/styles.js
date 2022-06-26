import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../res/colors';

const { width, height } = Dimensions.get('window');
const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.white,
    flex: 1,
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

  alertConfirmButtonText: { fontSize: 12 },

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

  addEmailOpacity: { width: '10%', alignItems: 'center' },

  messageView: {
    minHeight: height / 2,
    width: width * 0.93,
    alignSelf: 'center',
    marginVertical: 15,
    borderColor: COLORS.lightGrey3,
    borderWidth: 1,
    padding: 10,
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
    alignItems: 'center',
    marginTop: 20,
    alignSelf: 'flex-end',
    borderRadius: 2,
    marginRight: width / 20,
    marginBottom: height / 12,
    minWidth: width / 3.5,
  },

  sendText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '400',
  },

  errorText: {
    color: COLORS.red,
    fontSize: 12,
    marginTop: 5,
    width: '90%',
    alignSelf: 'center',
  },

  sendMessagesRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  }
});

export default styles;
