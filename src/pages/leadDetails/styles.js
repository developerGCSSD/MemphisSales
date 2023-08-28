import {StyleSheet, Dimensions, Platform} from 'react-native';
import {COLORS} from '../../res/colors';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  headerView: {
    flexDirection: 'row',
    width: width * 0.9,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  seperator:{
    borderWidth:0.6,
    borderColor:COLORS.lightGrey3
  },
  iconStyle:{
    width:25,
    height:25,
    marginRight:10,
    left:width*0.03
  },
  row_View:{
    flexDirection:"row",
    alignItems:"center",
    height:height*0.08,
    width:width*0.9
  },
  attachment_Txt:{
    fontSize:16,
    fontWeight:"500",
    left:width*0.03
  },
  attachment_Cancel_Txt:{
    fontSize:16,
    fontWeight:"800",
    alignSelf:"center",
    color:COLORS.blue,
    textAlign:"center",

  },
  cancel_Btn:{
    height:height*0.08,
    width:width*0.95,
    alignItems:"center",
    position:"absolute",
    bottom:0,
    backgroundColor:"white",
    alignSelf:'center',
    borderRadius:10,
    marginTop:5,
    justifyContent:"center",
    height:height*0.07,
  },
  headerText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.purple,
    marginLeft: width * 0.05,
    marginBottom: width * 0.02,
  },

  assignOpacity: {
    backgroundColor: COLORS.blue,
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 7,
    borderRadius: 5,
  },

  assignImage: {width: 18, height: 18, marginRight: 10},

  text: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '400',
  },

  actionButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginVertical: 5,
  },

  newReplyOpacity: {
    padding: 7,
    backgroundColor: COLORS.blue,
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: 5,
    width: width * 0.2,
  },

  topTabList: {
    justifyContent: 'space-around',
    paddingVertical: 10,
  },

  topTabText: {fontSize: 12, fontWeight: '400'},

  footerView: {marginBottom: height * 0.05},

  mainView: {
    backgroundColor: COLORS.white,
    flex: 1,
  },

  alertContent: {width: width * 0.75, height: 100},

  alertConfirmButton: {
    minWidth: 70,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadAttachments:{
    backgroundColor:"white",
    width:width * 0.95,
    position:"absolute",
    bottom:height*0.075,
    alignSelf:"center",
    borderRadius:10,
  },
  uploadDocumentModal:{
    backgroundColor:"white",
    width:width,
    position:"absolute",
    alignSelf:"center",
    borderRadius:10,
    height:height 
  },
  uploadDocumentView:{
    flexDirection:"row",
    alignItems:"center",
    width:width*0.92,
    padding:10,
    justifyContent:"space-between",
    alignSelf:'center',
    marginTop:height*0.045
  },
  
  alertConfirmButtonText: {alignSelf: 'center', fontSize: 12},

  cardsView: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: width * 0.95,
    alignSelf: 'center',
  },

  cardLatestMessageHint: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.blue,
    top: 5,
    left: 5,
    width: 8,
    height: 8,
    borderRadius: 8 / 2,
    minWidth: 'auto',
    minHeight: 'auto',
    paddingHorizontal: 1,
  },

  card: {
    height: height * 0.1,
    width: width * 0.28,
    marginTop: height / 40,
  },

  flatList: {
    width: '95%',
    alignSelf: 'center',
    zIndex: -1,
  },

  imageViewModal: {
    height: height,
    alignItems: 'center',
    justifyContent: 'center',
  },

  imageViewSafeArea: {
    backgroundColor: 'rgba(0,0,0,0.8)',
    height: height,
    width: width,
    alignItems: 'center',
    bottom: 6.6,
  },

  imageViewOpacity: {
    alignSelf: 'flex-end',
    position: 'absolute',
    top: height / 17,
    right: 20,
    zIndex: 1,
  },

  imageViewImage: {width: 20, height: 20},

  videoViewImage: {
    backgroundColor: 'black',
    width: width * 0.95,
    alignSelf: 'center',
    borderRadius: 10,
    bottom: height / 20,
  },

  loadingView: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalView: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 10,
  },

  chooseOpacity: {
    backgroundColor: COLORS.blue,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    alignSelf: 'center',
    marginTop: height / 25,
  },

  chooseText: {color: COLORS.white, fontSize: 12, fontWeight: '400'},

  imageBackground: {
    height: Platform.OS == 'android' ? height / 9 : height / 9.1,
  },

  messageContainer: {
    height: 
    Platform.OS == 'ios' ? height / 1.5 : 
    height / 1.4,
    paddingBottom: Platform.OS == 'ios' ? 0 : height / 13,
  },

  listView: {
    bottom: Platform.OS == 'ios' ? height / 25 : 0,
    paddingTop: Platform.OS == 'ios' ? 10 : 0,
  },

  composerView: {
    flexDirection: 'row',
    width: width,
    alignItems: 'center',
    position: Platform.OS == 'ios' ? 'absolute' : 'relative',
    top: 0,
    justifyContent: 'space-between',
  },

  composerScrollView: {
    padding: 5,
    minHeight: 50,
    maxHeight: 65,
  },

  composerTextInput: {
    width: '65%',
    color: COLORS.black,
    margin: 0,
    borderWidth: 0,
    minHeight: 50,
    maxHeight: 70,
    left: 10,
    paddingVertical:10,
    bottom:Platform.OS == 'android'? 3 : 0,
  },

  composerButtonsView: {
    width:"35%",
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent:'space-evenly'
  },

  composerButtonImage: {width: 20, height: 20, resizeMode: 'contain'},

  composerOpacity: {
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  videoOpacity: {
    height: 110,
    borderRadius: 10,
    width: 157,
    marginBottom: 5,
  },

  videoImage: {
    width: '100%',
    height: '100%',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
  },
  loading_View:{
  flex:1,
  alignItems:"center",
  justifyContent:"center"
  },
  pdf_View:{
    height:height*0.92,
    width:width*0.9,
    alignSelf:"center"
  },
  no_Preview_Avaliabvle:{
    fontSize:16,
    fontWeight:"600",
    alignSelf:"center"

  },
  loading_Txt:{
    color:COLORS.blue,
    fontSize:14  ,
    marginTop:5
  }
});

export default styles;
