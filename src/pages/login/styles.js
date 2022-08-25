import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../res/colors';

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.grey,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  alertContent: { width: width * 0.65, height: 80 },

  alertConfirmButton: {
    minWidth: 70,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },

  alertConfirmButtonText: { alignSelf: 'center', fontSize: 12 },

  layer1: {
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: 15,
    width: width * 0.78,
    bottom: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },

  layer2: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    width: width * 0.85,
    height: Platform.OS == 'ios' ? height / 2.4 : height / 2.25,
    borderRadius: 15,
    top: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  containerView: {
    height: height,
    alignItems: 'center',
    justifyContent: 'center',
  },

  layer3: {
    backgroundColor: COLORS.white,
    top: 15,
    width: width * 0.9,
    borderRadius: 15,
  },

  contentView: {
    paddingVertical: 35,
    width: '100%',
    alignItems: 'center',
  },

  header: {
    color: COLORS.lightPurple,
    fontSize: 20,
    marginBottom: 30,
    fontWeight: '500',
  },

  input: {
    paddingVertical: Platform.OS == 'android' ? 0 : 7,
  },

  errorText: {
    color: COLORS.red,
    marginTop: 5,
    fontSize: 12,
    width: '90%',
  },

  inputView: { marginTop: 7 },

  forgetOpacity: {
    width: '40%',
    marginTop: 10,
    alignSelf: 'flex-end',
    paddingHorizontal: 15,
  },

  forgetText: {
    color: COLORS.purple,
    fontSize: 12,
    fontWeight: '400',
    alignSelf: 'flex-end',
  },
  registerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    top: height * 0.02,
  },
  registerText: {
    color: COLORS.lightPurple,
    fontSize: width * 0.038,
  },
});

export default styles;
