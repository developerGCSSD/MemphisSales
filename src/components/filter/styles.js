import {Dimensions, StyleSheet} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  line: {
    backgroundColor: COLORS.blue,
    width: width / 2.7,
    height: 5,
    borderRadius: 5,
    marginTop: 5,
  },

  rbView: {flex: 1, alignItems: 'center', paddingHorizontal: 15},

  header: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.blue,
    marginTop: 15,
    marginBottom: 20,
  },

  scrollView: {width: '100%'},

  dropdownView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 10,
  },

  text: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.purple,
  },

  opacity: {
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

  opacityText: {color: COLORS.white, fontSize: 14, fontWeight: '500'},
});

export default styles;
