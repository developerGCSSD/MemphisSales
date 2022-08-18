import {Dimensions, StyleSheet} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  rbView: {flex: 1, alignItems: 'center', paddingHorizontal: 15},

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

  scrollView: {width: '100%'},

  inputView: {width: width * 0.9},

  input: {
    right: Platform.OS == 'android' ? 3 : -1,
  },

  text: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.purple,
    marginTop: 10,
  },

  applyOpacity: {
    width: width * 0.9,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: COLORS.blue,
    position: 'absolute',
    bottom: height / 25,
  },

  applyOpacityText: {color: COLORS.white, fontSize: 14, fontWeight: '500'},
});

export default styles;
