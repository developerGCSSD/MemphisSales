import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  buttonOpacity: {
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    fontSize: 14,
    fontWeight: '400',
  },

  itemView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },

  itemText: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.purple,
    top: 10,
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
    color: COLORS.purple,
    alignSelf: 'flex-start',
    marginBottom: 20,
  },

  inputView: {
    borderWidth: 1,
    borderColor: COLORS.lightGrey3,
    alignSelf: 'center',
    width: '80%',
    marginBottom: 15,
  },

  input: {
    paddingHorizontal: 10,
    paddingBottom: 5,
    width: '100%',
  },

  errorText: {
    color: COLORS.red,
    fontSize: 12,
    alignSelf: 'flex-start',
    marginLeft: width / 6,
    bottom: 10,
  },

  buttonView: {
    height: 1,
    width: width * 0.9,
    backgroundColor: COLORS.lightGrey3,
    marginTop: 30,
  },

  line: {
    height: 50,
    width: 1,
    backgroundColor: COLORS.lightGrey3,
  },
});

export default styles;
