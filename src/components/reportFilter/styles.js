import { Dimensions, StyleSheet } from 'react-native';
import { COLORS } from '../../res/colors';

const { width, height } = Dimensions.get('window');
const styles = StyleSheet.create({
  rbView: { flex: 1, alignItems: 'center', paddingHorizontal: 15 },

  line: {
    backgroundColor: COLORS.blue,
    width: width / 2.7,
    height: 5,
    borderRadius: 5,
    marginTop: 5,
  },

  header: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.blue,
    marginTop: 15,
    marginBottom: 20,
  },

  scrollView: { width: '100%' },


  inputView: { width: width * 0.9 },

  input: {
    right: Platform.OS == 'android' ? 3 : -1,
  },

  text: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.purple,
    marginTop: 10
  },

  dropDownView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 25,
  },

  dropDown: { paddingBottom: 10, width: '48%' },

  dropDownButton: { width: '100%' },

  multisliderContainer: { alignItems: 'center', height: 15 },

  multisliderSelected: { backgroundColor: COLORS.orange, opacity: 0.5 },

  multisliderUnselected: { backgroundColor: COLORS.lightGrey1 },

  multisliderMarker: {
    backgroundColor: COLORS.orange,
    width: 20,
    height: 20,
  },

  multisliderTrack: { height: 6, borderRadius: 5 },

  multisliderTextView: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: width * 0.88,
    justifyContent: 'space-between',
    marginBottom: 25,
  },

  multisliderText: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.grey1,
  },

  button: { marginVertical: height / 15 },
});

export default styles;
