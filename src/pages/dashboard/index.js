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
import GetUnassignedRequests from '../../apis/dashboard/getUnassignedRequests';
import {getNotifications} from '../../redux/actions/settingDataActions';
import {getStatusCount} from '../../redux/actions/settingDataActions';
import FilterRequests from '../../apis/dashboard/filterRequests';
import GetRequests from '../../apis/dashboard/getRequests';
import GetSearchData from '../../apis/dashboard/search';
import LeadCard from '../../components/leadCard';
import Filter from '../../components/filter';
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
  const [filter, setFilter] = useState(false);
  const [requests, setRequests] = useState({});
  const [loading, setLoading] = useState(true);
  const [filterData, setFilterData] = useState([]);
  const [loadingMore, setLoadingMore] = useState(false);
  const [scrollEnd, setScrollEnd] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const isFocused = useIsFocused();
  let flatListRef = useRef();
  const assignPermission =
    props.systemUser.AccessPermissions['Assign Sales Leads']._update;
  const [type, setType] = useState(
    getType ? getType : assignPermission == 1 ? 40 : 6,
  );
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

  useEffect(() => {
    currentPage <= totalPages ? getRequests() : setLoadingMore(false);
  }, [currentPage]);

  //console.log('count', props.statusCount);
  useEffect(() => {
    !loading ? setLoading(true) : null;
    getRequests();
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

  const getRequests = () => {
    type == 40
      ? GetUnassignedRequests(
          props.systemUser.id,
          currentPage,
          10,
          props.systemUser.token,
        )
          .then(response => {
            setLoading(false);
            const obj = JSON.parse(JSON.stringify(response));
            obj.unassigned_requests = requests?.unassigned_requests
              ? [
                  ...requests.unassigned_requests,
                  ...response.unassigned_requests,
                ]
              : response.unassigned_requests;
            setRequests(obj);
            setTotalPages(response.numberOfPages);
          })
          .catch(error => {
            setLoading(false);
            console.error('GetUnassignedRequests', error);
          })
      : filter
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
          filterData[14],
          filterData[15],
          filterData[16],
          filterData[17],
          props.systemUser?.token,
        )
          .then(response => {
            setLoading(false);
            const obj = JSON.parse(JSON.stringify(response));
            obj.requests = requests?.requests
              ? [...requests.requests, ...response.requests]
              : response.requests;
            setRequests(obj);
            setTotalPages(response.numberOfPages);
          })
          .catch(error => {
            setLoading(false);
            console.error('filter Call', error);
          })
      : type != null
      ? GetRequests(
          props.systemUser.id,
          type,
          0,
          currentPage,
          10,
          props.systemUser.token,
        )
          .then(response => {
            setLoading(false);
            const obj = JSON.parse(JSON.stringify(response));
            obj.requests = requests?.requests
              ? [...requests.requests, ...response.requests]
              : response.requests;
            setRequests(obj);
            setTotalPages(response.numberOfPages);
          })
          .catch(error => {
            setLoading(false);
            console.error('GetRequestsCall', error);
          })
      : getSearch();
  };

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

  const handleLoadMore = () => {
    setCurrentPage(currentPage + 1);
    setLoadingMore(true);
  };

  const clearRequests = () => {
    setRequests({});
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
          rightImage={
            type != 40 && searchText == null
              ? require('../../../assets/images/filter.png')
              : null
          }
          rightImageStyle={{
            right: unReadedNotifications > 0 ? width / 11 : 15,
          }}
          rightPress={() => {
            setCurrentPage(1);
            RBSheetRef.open();
          }}
          notifications
          notificationsCount={unReadedNotifications}
          notificationsPress={() => navigation.navigate('Notifications')}
          notificationsViewStyle={{
            left: unReadedNotifications > 0 ? width / 6 : width / 4.5,
            width: width / 8,
          }}
          mainViewStyle={{top: 15}}
          leftIconImage={require('../../../assets/images/search.png')}
          leftViewStyle={{bottom: 8}}
          leftPress={() => setModalVisiable(true)}
        />
      </ImageBackground>

      <Filter
        RBSheetRef={RBSheetRef}
        setRef={val => setRBSheetRef(val)}
        status={type}
        filter={filter}
        monthly={0}
        page={currentPage}
        count={10}
        clearRequests={clearRequests}
        onApply={filterData => {
          setFilter(true);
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
            top: Platform.OS == 'ios' ? 10 : 0,
          }}
        />
      </Modal>

      <>
        {text == null ? (
          <View style={styles.cardsView}>
            <Card
              color={
                type == 40 && assignPermission == 1 ? COLORS.blue : COLORS.black
              }
              text="Assignments"
              onPress={() => {
                if (type != 40) {
                  setLoading(true);
                  setFilter(false);
                  setType(40);
                  setCurrentPage(1);
                  setRequests({});
                  setSearchText(null);
                  setText(null);
                }
              }}
              image={
                assignPermission == 0
                  ? require('../../../assets/images/dimmedUnassignedRequests.png')
                  : require('../../../assets/images/unassignedRequests.png')
              }
              count={props.statusCount ? props.statusCount['0']?.Count : null}
              disabled={assignPermission == 0}
            />

            <Card
              color={type == 6 ? COLORS.blue : COLORS.black}
              text="New Requests"
              onPress={() => {
                if (type != 6) {
                  setLoading(true);
                  setType(6);
                  setCurrentPage(1);
                  setFilter(false);
                  setRequests({});
                  setSearchText(null);
                  setText(null);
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
                  setCurrentPage(1);
                  setFilter(false);
                  setRequests({});
                  setSearchText(null);
                  setText(null);
                }
              }}
              image={require('../../../assets/images/pendingOperatorReply.png')}
              count={props.statusCount ? props.statusCount['2']?.Count : null}
            />
          </View>
        ) : null}

        {text != null ? (
          <Text
            style={{
              marginHorizontal: width / 15,
              color: COLORS.purple,
              marginTop: 5,
              fontSize: 14,
              fontWeight: 'bold',
              bottom: 10,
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
            extraData={checkValue}
            onEndReached={() => setScrollEnd(true)}
            onMomentumScrollEnd={() => {
              scrollEnd && currentPage <= totalPages ? handleLoadMore() : null;
              setScrollEnd(false);
            }}
            onEndReachedThreshold={0.1}
            ListFooterComponent={() => {
              return loadingMore ? (
                <View
                  style={{
                    marginTop: 10,
                    marginBottom: height / 7,
                  }}>
                  <ActivityIndicator color={COLORS.purple} size={'large'} />
                  <Text
                    style={{
                      color: COLORS.purple,
                      fontSize: 14,
                      fontWeight: 'bold',
                      textAlign: 'center',
                      padding: 5,
                    }}>
                    Loading...
                  </Text>
                </View>
              ) : (
                <View
                  style={{
                    marginTop: 10,
                    marginBottom: height / 7,
                  }}></View>
              );
            }}
            renderItem={({item, index}) => (
              <LeadCard
                viewStyle={{
                  marginBottom: 15,
                }}
                lead={item}
                assignPermission={assignPermission}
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
