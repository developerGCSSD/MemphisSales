import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');
const styles = StyleSheet.create({
  itemOpacity: {
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  itemText: {
    fontSize: 14,
    fontWeight: '400',
  },

  mainView: {
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    fontWeight: 'bold',
    fontSize: 14,
    color: COLORS.blue1,
    alignSelf: 'flex-start',
    marginBottom: 20,
  },

  inputView: {
    borderWidth: 1,
    borderColor: COLORS.lightGrey1,
    alignSelf: 'center',
    width: '100%',
  },

  input: {
    paddingHorizontal: 10,
    paddingBottom: 5,
    width: '100%',
  },

  itemView: {
    height: 1,
    width: width * 0.9,
    backgroundColor: COLORS.lightGrey1,
    marginTop: 30,
  },

  line: {
    height: 50,
    width: 1,
    backgroundColor: COLORS.lightGrey1,
  },
});

export default styles;
