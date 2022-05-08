import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');
const styles = StyleSheet.create({
  mainView: {
    backgroundColor: 'white',
    flex: 1,
  },

  flatList: {
    width: '95%',
    alignSelf: 'center',
  },

  flatListView: {
    borderColor: COLORS.lightGrey1,
    marginBottom: 7,
    paddingVertical: 5,
  },

  quesOpacity: {
    backgroundColor: COLORS.white,
    padding: 10,
  },

  view: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },

  msgView1: {width: '60%'},

  msgView2: {
    flexDirection: 'row',
    width: '30%',
    justifyContent: 'space-between',
  },

  salesName: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.black,
  },

  msgName: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.green,
  },

  msgDate: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.grey1,
    textAlign: 'justify',
  },

  arrowImage: {width: 20, height: 20},

  inputView: {
    width: width * 0.9,
    borderWidth: 1,
    borderColor: COLORS.lightGrey1,
    alignSelf: 'center',
    marginTop: 15,
  },

  multiInput: {
    paddingBottom: height / 20,
    width: width * 0.9,
    paddingHorizontal: 10,
  },

  lastView: {
    marginTop: 10,
    paddingBottom: 15,
  },
  
  lineView: {
    height: 1,
    width: width * 0.94,
    backgroundColor: 'rgba(117, 117, 117, 0.5)',
    alignSelf: 'center',
  },
});

export default styles;
