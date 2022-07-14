import React, {useEffect, useState, useRef, createRef} from 'react';
import {
  View,
  Text,
  Dimensions,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
  ImageBackground,
  Platform,
} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import {bindActionCreators} from 'redux';
import Modal from 'react-native-modal';
import {connect} from 'react-redux';
import {getNotifications} from '../../redux/actions/settingDataActions';
import {getStatusCount} from '../../redux/actions/settingDataActions';
import GetRequests from '../../apis/dashboard/getRequests';
import GetUnassignedRequests from '../../apis/dashboard/getUnassignedRequests';
import FilterRequests from '../../apis/dashboard/filterRequests';
import GetSearchData from '../../apis/dashboard/search';
import Filter from '../../components/filter';
import LeadCard from '../../components/leadCard';
import Header from '../../components/header';
import Search from '../../components/search';
import Card from '../../components/card';
import {COLORS} from '../../res/colors';
import styles from './styles';

const Dashboard = props => {
  const {navigation, route} = props;
  const {width, height} = Dimensions.get('window');
  const getType = route.params?.type;
  const [unReadedNotifications, setUnReadedNotifications] = useState(null);
  const [modalVisiable, setModalVisiable] = useState(false);
  let [RBSheetRef, setRBSheetRef] = useState(createRef());
  const [searchText, setSearchText] = useState(null);
  const [text, setText] = useState(null);
  const [type, setType] = useState(getType ?? 40);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterData, setFilterData] = useState([]);
  const isFocused = useIsFocused();
  let flatListRef = useRef();
  let checkValue =
    searchText && modalVisiable == false
      ? requests
      : type == 40
      ? requests?.unassigned_requests
      : requests?.requests ?? requests;

  useEffect(() => {
    flatListRef.current != undefined
      ? flatListRef.current.scrollToOffset({animated: true, offset: 0})
      : null;

    props.getNotifications(props.systemUser?.id, 1, props.systemUser?.token);
    props.getStatusCount(props.systemUser?.id, props.systemUser?.token);
  }, [isFocused]);

  console.log('count', props.statusCount);

  useEffect(() => {
    !loading ? setLoading(true) : null;
    type == 40
      ? GetUnassignedRequests(props.systemUser.id, props.systemUser.token)
          .then(response => {
            setLoading(false);
            setRequests(response);
          })
          .catch(error => {
            setLoading(false);
            console.error('GetUnassignedRequests', error);
          })
      : type == 'filter'
      ? FilterRequests(
          filterData[0],
          filterData[1],
          filterData[2],
          filterData[3],
          filterData[4],
          filterData[5],
          filterData[6],
          filterData[7],
          filterData[8],
          filterData[9],
          filterData[10],
          filterData[11],
          filterData[12],
          filterData[13],
          props.systemUser?.token,
        )
          .then(response => {
            setLoading(false);
            setRequests(response);
          })
          .catch(error => {
            setLoading(false);
            console.error('filter Call', error);
          })
      : type != null
      ? GetRequests(
          props.systemUser.id,
          props.systemUser.company_id,
          type,
          props.systemUser.token,
        )
          .then(response => {
            setLoading(false);
            setRequests(response);
          })
          .catch(error => {
            setLoading(false);
            console.error('GetRequestsCall', error);
          })
      : getSearch();
  }, [type, filterData, isFocused]);

  useEffect(() => {
    let unRead = [];
    if (props.notifications) {
      unRead = props.notifications?.requestNotifications.filter(
        notify => notify?.StaffNotification.read == false,
      );
      setUnReadedNotifications(unRead?.length);
    }
  }, [props.notifications]);

  const getSearch = () => {
    GetSearchData(searchText, props.systemUser.token)
      .then(searchData => {
        setLoading(false);
        setRequests(searchData);
      })
      .catch(error => {
        setLoading(false);
        console.error('GetSearchData Call', error);
      });
  };

  const search = () => {
    setModalVisiable(!modalVisiable);
    setText(searchText);
    if (searchText?.length > 0) {
      setType(null);
      setLoading(true);
      getSearch();
    }
  };

  return (
    <SafeAreaView style={styles.mainView}>
      <ImageBackground
        style={{
          marginBottom: height / 30,
          height: Platform.OS == 'android' ? height / 10 : height / 11.5,
        }}
        source={require('../../../assets/images/rectangle.png')}>
        <Header
          leftText={''}
          centerText="Dashboard"
          rightImage={require('../../../assets/images/search.png')}
          rightImageStyle={{
            right: unReadedNotifications > 0 ? width / 11 : 15,
          }}
          rightPress={() => setModalVisiable(true)}
          notifications
          notificationsCount={unReadedNotifications}
          notificationsPress={() => navigation.navigate('Notifications')}
          notificationsViewStyle={{
            left: unReadedNotifications > 0 ? width / 6 : width / 4.5,
            width: width / 8,
          }}
          mainViewStyle={{top: 15}}
          leftIconImage={require('../../../assets/images/filter.png')}
          leftViewStyle={{bottom: 8}}
          leftPress={() => RBSheetRef.open()}
        />
      </ImageBackground>

      <Filter
        RBSheetRef={RBSheetRef}
        setRef={val => setRBSheetRef(val)}
        onApply={filterData => {
          setType('filter');
          setFilterData(filterData);
        }}
      />

      <Modal
        onBackdropPress={() => {
          // setSearchText(null);
          // setText(null);
          setModalVisiable(!modalVisiable);
        }}
        isVisible={modalVisiable}
        style={{
          margin: 0,
          alignItems: 'center',
          justifyContent: 'flex-start',
          paddingTop: 10,
        }}
        backdropOpacity={0.2}>
        <Search
          placeholder="Search"
          value={searchText}
          onChange={txt => setSearchText(txt)}
          onClear={() => {
            setSearchText(null);
            setText(null);
            setType(40);
          }}
          onSubmit={search}
          autoFocus={true}
          mainViewStyle={{
            backgroundColor: COLORS.white,
            width: width * 0.95,
          }}
        />
      </Modal>

      <>
        <View style={styles.cardsView}>
          <Card
            color={type == 40 ? COLORS.blue : COLORS.black}
            text="Assignments"
            onPress={() => {
              if (type != 40) {
                setLoading(true);
                setType(40);
              }
            }}
            image={require('../../../assets/images/unassignedRequests.png')}
            count={props.statusCount ? props.statusCount['0']?.Count : null}
          />

          <Card
            color={type == 6 ? COLORS.blue : COLORS.black}
            text="New Requests"
            onPress={() => {
              if (type != 6) {
                setLoading(true);
                setType(6);
              }
            }}
            image={require('../../../assets/images/incomingLeads.png')}
            count={props.statusCount ? props.statusCount['6']?.Count : null}
          />

          <Card
            color={type == 2 ? COLORS.blue : COLORS.black}
            text="Pending Operator"
            onPress={() => {
              if (type != 2) {
                setLoading(true);
                setType(2);
              }
            }}
            image={require('../../../assets/images/pendingOperatorReply.png')}
            count={props.statusCount ? props.statusCount['2']?.Count : null}
          />
        </View>

        {text != null ? (
          <Text
            style={{
              marginHorizontal: width / 15,
              color: COLORS.purple,
              marginTop: 5,
              fontSize: 14,
            }}>
            Search result for{' '}
            <Text style={{color: COLORS.black, fontSize: 12}}>"{text}"</Text>
          </Text>
        ) : null}

        {loading ? (
          <View style={styles.loadView}>
            <ActivityIndicator color={COLORS.purple} />
          </View>
        ) : checkValue?.length > 0 ? (
          <FlatList
            ref={flatListRef}
            showsVerticalScrollIndicator={false}
            style={{marginTop: 10}}
            data={checkValue}
            renderItem={({item, index}) => (
              <LeadCard
                viewStyle={{
                  marginBottom:
                    checkValue.length - 1 == index ? height / 10 : 15,
                }}
                lead={item}
                onPress={() =>
                  navigation.navigate('leadDetails', {
                    lead: item,
                    statuses: requests.statuses ?? [],
                    type: type,
                  })
                }
                type={type}
                onAssignmentPress={() => {
                  navigation.navigate('Assignments', {lead: item, type: type});
                }}
              />
            )}></FlatList>
        ) : (
          <View style={styles.emptyView}>
            <Text style={styles.emptyText}>No Content Found</Text>
          </View>
        )}
      </>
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
