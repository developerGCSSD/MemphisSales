import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');
const styles = StyleSheet.create({
  mainView: {
    backgroundColor: COLORS.grey,
    flex: 1,
  },

  imageBackground:{
    marginBottom: height / 30,
    height: Platform.OS == 'android' ? height / 10 : height / 11.5,
  },
  

  searchModal:{
    margin: 0,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 10,
  },
  
  cardsMainView: {alignItems: 'center'},

  cardsView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width * 0.95,
    alignSelf: 'center',
  },

  loadView: {height: height / 2, justifyContent: 'center'},

  emptyView: {
    alignItems: 'center',
    justifyContent: 'center',
    height: height / 2,
  },

  emptyText: {
    color: COLORS.purple,
    fontWeight: '500',
    fontSize: 12,
  },
});

export default styles;
