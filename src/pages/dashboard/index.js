import React, {useEffect, useState, useRef, useCallback} from 'react';
import {
  View,
  Dimensions,
  SafeAreaView,
  ImageBackground,
  Platform,
  Alert,
} from 'react-native';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import {bindActionCreators} from 'redux';
import Modal from 'react-native-modal';
import {connect} from 'react-redux';
import {getNotifications} from '../../redux/actions/settingDataActions';
import {getStatusCount} from '../../redux/actions/settingDataActions';
import GetRequests from '../../apis/dashboard/getRequests';
import GetUnassignedRequests from '../../apis/dashboard/getUnassignedRequests'
import Header from '../../components/header';
import Search from '../../components/search';
import Card from '../../components/card';
import {COLORS} from '../../res/colors';
import styles from './styles';

const Dashboard = props => {
  const {navigation} = props;
  const {width, height} = Dimensions.get('window');
  const [unReadNotifications, setUnReadNotifications] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [searchText, setSearchText] = useState(null);
  const [newRequestNum, setNewRequestNum] = useState(0);
  const [pendingReplyNum, setPendingReplyNum] = useState(0);
  const [pendingOperatorNum, setPendingOperatorNum] = useState(0);
  const [confirmedFileNum, setConfirmedFileNum] = useState(0);
  const [postponedFileNum, setPostponedFileNum] = useState(0);
  const [canceledFileNum, setCanceledFileNum] = useState(0);
  const [assignmentsFileNum, setAssignmentsFileNum] = useState(0);
  const [monthlyNum, setMonthlyNum] = useState(0);

  const isFocused = useIsFocused();
  let flatListRef = useRef();
  const assignPermission =
    props?.systemUser?.AccessPermissions['Assign Sales Leads']?._update;
  const salesManagerReports =
    props?.systemUser?.AccessPermissions['Sales Manager Reports']?._read;
  const salesReports =
    props?.systemUser?.AccessPermissions['Sales Reports']?._read;

  useEffect(() => {
    if (!isFocused) return;

    flatListRef.current != undefined
      ? flatListRef.current.scrollToOffset({animated: true, offset: 0})
      : null;

    props.getNotifications(props.systemUser?.id, 1, props.systemUser?.token);
    props.getStatusCount(props.systemUser?.id, props.systemUser?.token);
  }, [isFocused]);




  useEffect(()=>{
    getStatusCount(props.systemUser?.id, props.systemUser?.token)
  },[])
  
  useEffect(() => {
    let unRead = [];
    if (props.notifications) {
      unRead = props.notifications?.requestNotifications?.filter(
        notify => notify?.StaffNotification.read == false,
      );
      setUnReadNotifications(unRead?.length);
    }
  }, [props.notifications]);

  const search = () => {
    setModalVisible(!modalVisible);
    if (searchText?.length > 0) {
      navigation.navigate('Search', {
        searchText: searchText,
      });
    }
  };
  console.warn("props.systemUser",props)


  useFocusEffect(
    useCallback(() => { 
        GetRequests(props.systemUser?.id,6,0,1,10000,null,props.systemUser?.token).then((res)=>{
        setNewRequestNum(res?.requests?.length)
      })
        GetRequests(props.systemUser?.id,4,0,1,10000,null,props.systemUser?.token).then((res)=>{
        setPendingReplyNum(res?.requests?.length)
      })
        GetRequests(props.systemUser?.id,2,0,1,10000,null,props.systemUser?.token).then((res)=>{
        setPendingOperatorNum(res?.requests?.length)
      })
        GetRequests(props.systemUser?.id,1,0,1,10000,1,props.systemUser?.token).then((res)=>{
        setConfirmedFileNum(res?.requests?.length)
      })
        GetRequests(props.systemUser?.id,1,0,1,10000,4,props.systemUser?.token).then((res)=>{
        setPostponedFileNum(res?.requests?.length)
      })
        GetRequests(props.systemUser?.id,1,0,1,10000,5,props.systemUser?.token).then((res)=>{
        setCanceledFileNum(res?.requests?.length)
      })
        GetUnassignedRequests(props.systemUser?.id,1,10000,props.systemUser?.token).then((res)=>{
        setAssignmentsFileNum(res?.unassigned_requests?.length)
      })
        GetRequests(props.systemUser?.id,0,1,1,10000,null,props.systemUser?.token).then((res)=>{
        setMonthlyNum(res?.requests?.length)
      })  
    }, [])
  )
  

  useEffect(() => {
      GetRequests(props.systemUser.id,6,0,1,100,null,props.systemUser.token).then((res)=>{
      setNewRequestNum(res?.requests?.length)
      
    })
      GetRequests(props.systemUser.id,4,0,1,100,null,props.systemUser.token).then((res)=>{
      setPendingReplyNum(res?.requests?.length)
    })
      GetRequests(props.systemUser.id,2,0,1,100,null,props.systemUser.token).then((res)=>{
      setPendingOperatorNum(res?.requests?.length)
      console.warn("setPendingOperatorNum",res?.requests);
    })
      GetRequests(props.systemUser.id,1,0,1,100,1,props.systemUser.token).then((res)=>{
      setConfirmedFileNum(res?.requests?.length)
    })
      GetRequests(props.systemUser.id,1,0,1,100,4,props.systemUser.token).then((res)=>{
      setPostponedFileNum(res?.requests?.length)
    })
      GetRequests(props.systemUser.id,1,0,1,100,5,props.systemUser.token).then((res)=>{
      setCanceledFileNum(res?.requests?.length)
    })
      GetUnassignedRequests(props.systemUser.id,1,100,props.systemUser.token).then((res)=>{
      setAssignmentsFileNum(res?.unassigned_requests?.length)
    })
      GetRequests(props.systemUser.id,0,1,1,100,null,props.systemUser.token).then((res)=>{
      setMonthlyNum(res?.requests?.length)
    })
  },[])
 

  return ( 
    <SafeAreaView style={styles.mainView}>
      <ImageBackground
        resizeMode="stretch"
        style={styles.imageBackground}
        source={require('../../../assets/images/menuRectangle.png')}>
        <Header
          leftText={''}
          centerText="Dashboard"
          notifications
          notificationsCount={unReadNotifications}
          notificationsPress={() => navigation.navigate('Notifications')}
          notificationsViewStyle={{
            left: unReadNotifications > 0 ? width / 6 : width / 4.5,
            width: width / 8,
          }}
          mainViewStyle={{top: height / 24}}
          rightImage={require('../../../assets/images/search.png')}
          rightPress={() => setModalVisible(true)}
          rightViewStyle={{
            right: unReadNotifications > 0 ? width / 12 : width / 25,
          }}
          menu
          menuPress={() => navigation.navigate('Menu')}
          leftIconImage
        />
      </ImageBackground>

      <Modal
        onBackdropPress={() => {
          setModalVisible(false);
        }}
        isVisible={modalVisible}
        style={styles.searchModal}
        backdropOpacity={0.2}>
        <Search
          placeholder="Search"
          value={searchText}
          onChange={txt => setSearchText(txt)}
          onClear={() => {
            setSearchText(null);
          }}
          onSubmit={search}
          mainViewStyle={{
            backgroundColor: COLORS.white,
            width: width * 0.95,
            top: Platform.OS == 'ios' ? height / 18 : 0,
          }}
        />
      </Modal>

      <View style={styles.cardsView}>
        <Card
          text="New Requests"
          onPress={() => {
            setSearchText(null);
            navigation.navigate('LeadsByType', {
              type: 6,
              header: 'New Requests',
            });
          }}
          requestCount={newRequestNum}
          image={require('../../../assets/images/new.png')}
          count={props.statusCount ? props.statusCount['6']?.Count : null}
        />

        <Card
          text="Pending Client"
          onPress={() => {
            setSearchText(null);
            navigation.navigate('LeadsByType', {
              type: 4,
              header: 'Pending Client Reply',
            });
          }}
          requestCount={pendingReplyNum}
          image={require('../../../assets/images/client.png')}
          count={props.statusCount ? props.statusCount['4']?.Count : null}
        />

        <Card
          text="Pending Operator"
          onPress={() => {
            setSearchText(null);
            navigation.navigate('LeadsByType', {
              type: 2,
              header: 'Pending Operator Reply',
            });
          }}
          requestCount={pendingOperatorNum}
          image={require('../../../assets/images/operator.png')}
          count={props.statusCount ? props.statusCount['2']?.Count : null}
        />
      </View>

      <View style={styles.cardsView}>
        <Card
          text="Confirmed Files"
          onPress={() => {
            setSearchText(null);
            navigation.navigate('LeadsByType', {
              type: 1,
              header: 'Confirmed Files',
            });
          }}
          requestCount={confirmedFileNum}
          image={require('../../../assets/images/confirmed.png')}
          count={props.statusCount ? props.statusCount['F_1']?.Count : null}
        />

        <Card
          text="Postponed Files"
          onPress={() => {
            setSearchText(null);
            navigation.navigate('LeadsByType', {
              type: 400,
              header: 'Postponed Files',
            });
          }}
          requestCount={postponedFileNum}
          image={require('../../../assets/images/postponed.png')}
          count={props.statusCount ? props.statusCount['F_4']?.Count : null}
        />

        <Card
          text="Canceled Files"
          onPress={() => {
            setSearchText(null);
            navigation.navigate('LeadsByType', {
              type: 500,
              header: 'Canceled Files',
            });
          }}
          requestCount={canceledFileNum}
          image={require('../../../assets/images/canceled.png')}
          count={props.statusCount ? props.statusCount['F_5']?.Count : null}
        />
      </View>

      <View style={styles.cardsView}>
        <Card
          text="Assignments"
          onPress={() => {
            setSearchText(null);
            navigation.navigate('LeadsByType', {
              type: 40,
              header: 'Assignments',
            });
          }}
          requestCount={assignmentsFileNum}
          image={
            assignPermission == 0
              ? require('../../../assets/images/dimmedAssign.png')
              : require('../../../assets/images/assignment.png')
          }
          count={props.statusCount ? props.statusCount['0']?.Count : null}
          disabled={assignPermission == 0}
        />

        <Card
          text="Monthly"
          onPress={() => {
            setSearchText(null);
            navigation.navigate('LeadsByType', {
              type: 30,
              header: 'Monthly',
            });
          }}
          requestCount={monthlyNum}
          image={require('../../../assets/images/monthly.png')}
          count={props.statusCount ? props.statusCount['monthly']?.Count : null}
        />

        {salesManagerReports == 1 || salesReports == 1 ? (
          <Card
            text="Reports"
            onPress={() => {
              setSearchText(null);
              navigation.navigate('Reports');
            }}
            image={require('../../../assets/images/reports.png')}
          />
        ) : null}
      </View>
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'DASHBOARD');
  return {
    notifications: state.settingDataReducer?.notifications?.data,
    statusCount: state.settingDataReducer?.statusCount?.data,
    systemUser: state.authReducer?.systemUser?.data,
  };
};

const mapDispatchToProps = dispatch => {
  return bindActionCreators({getNotifications, getStatusCount}, dispatch);
};

export default connect(mapStateToProps, mapDispatchToProps)(Dashboard);
