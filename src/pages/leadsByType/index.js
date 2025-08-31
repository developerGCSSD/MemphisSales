import {useIsFocused} from '@react-navigation/native';
import React, {useState, useEffect, createRef} from 'react';
import {
  View,
  Text,
  Dimensions,
  ImageBackground,
  ActivityIndicator,
  SafeAreaView,
  FlatList,
  Alert,
} from 'react-native';
import {bindActionCreators} from 'redux';
import Modal from 'react-native-modal';
import {connect} from 'react-redux';
import {getNotifications} from '../../redux/actions/settingDataActions';
import GetUnassignedRequests from '../../apis/dashboard/getUnassignedRequests';
import FilterRequests from '../../apis/dashboard/filterRequests';
import GetRequests from '../../apis/dashboard/getRequests';
import LeadCard from '../../components/leadCard';
import Header from '../../components/header';
import Filter from '../../components/filter';
import {COLORS} from '../../res/colors';
import styles from './styles';
import Search from '../../components/search';

const LeadsByType = props => {
  const {navigation, route} = props;
  const {width, height} = Dimensions.get('window');
  const type = route.params?.type;
  const header = route.params?.header;
  const [unReadNotifications, setUnReadNotifications] = useState(null);
  let [RBSheetRef, setRBSheetRef] = useState(createRef());
  const [modalVisible, setModalVisible] = useState(false);
  const [searchText, setSearchText] = useState(null);
  const [filterData, setFilterData] = useState([]);
  const [filter, setFilter] = useState(false);
  const [requests, setRequests] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [scrollEnd, setScrollEnd] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const assignPermission =
    props?.systemUser?.AccessPermissions['Assign Sales Leads']?._update;
  const isFocused = useIsFocused();
  let checkValue =
    type == 40 ? requests?.unassigned_requests : requests?.requests ?? requests;

  useEffect(() => {
    if (!isFocused) return;
    props.getNotifications(props.systemUser?.id, 1, props.systemUser?.token);
  }, [isFocused]);

  useEffect(() => {
    currentPage <= totalPages ? getRequests() : setLoadingMore(false);
  }, [currentPage]);

  useEffect(() => {
    let unRead = [];
    if (props.notifications) {
      unRead = props.notifications?.requestNotifications?.filter(
        notify => notify?.StaffNotification.read == false,
      );
      setUnReadNotifications(unRead?.length);
    }
  }, [props.notifications]);

  useEffect(() => {
    if (!isFocused) return;
    !loading ? setLoading(true) : null;
    getRequests();
  }, [isFocused, filterData]);


  console.log("type",type);
  console.log("filter",filter);

  const getRequests = () => {
    type == 40 && filter == false
      ? GetUnassignedRequests(
          props.systemUser.id,
          currentPage,
          10,
          props.systemUser.token,
        )
          .then(response => {
            console.log('GetUnassignedRequests response', response);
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
          type == 1 ? 1 : type == 400 ? 4 : type == 500 ? 5 : null,
          0,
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
      : GetRequests(
          props.systemUser.id,
          type ? (type == 400 || type == 500 ? 1 : type) : 0,
          type == 30 ? 1 : 0,
          currentPage,
          10,
          type == 1 ? 1 : type == 400 ? 4 : type == 500 ? 5 : null,
          props.systemUser.token,
        )
          .then(response => {
            console.log("jdhhsdfdhs",response);
            setLoading(false);
            const obj = JSON.parse(JSON.stringify(response));
            obj.requests = requests?.requests
              ? [...requests.requests, ...response.requests]
              : response.requests;
            setTotalPages(response.numberOfPages);
            setRequests(obj);
          })
          .catch(error => {
            setLoading(false);
            console.error('GetRequestsCall', error);
          });
  };

  const handleLoadMore = () => {
    setCurrentPage(currentPage + 1);
    setLoadingMore(true);
  };

  const search = () => {
    setModalVisible(!modalVisible);
    if (searchText?.length > 0) {
      navigation.navigate('Search', {
        searchText: searchText,
      });
    }
  };

  const clearRequests = () => {
    setRequests({});
  };

  return (
    <SafeAreaView style={styles.mainView}>
      <Filter 
        RBSheetRef={RBSheetRef}
        setRef={val => setRBSheetRef(val)}
        status={type}
        filter={filter}
        monthly={type == 30 ? 1 : 0}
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
          setModalVisible(!modalVisible);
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

      <ImageBackground
        resizeMode="stretch"
        style={styles.imageBackground}
        source={require('../../../assets/images/menuRectangle.png')}>
        <Header
          leftIcon
          leftViewStyle={{bottom: unReadNotifications ? 0 : 0}}
          leftPress={() => navigation.goBack()}
          rightImage={
            type == 40 ? null : require('../../../assets/images/filter.png')
          }
          rightViewStyle={{
            right: unReadNotifications > 0 ? width / 3 : width / 3.3,
            width: width / 10,
          }}
          rightPress={() => {
            setCurrentPage(1);
            RBSheetRef.open();
          }}
          centerText={header}
          centerViewStyle={{
            width: '55%',
            right: width / 8,
          }}
          notifications
          notificationsCount={unReadNotifications}
          notificationsPress={() => navigation.navigate('Notifications')}
          notificationsViewStyle={{
            left: unReadNotifications > 0 ? -width / 7.5 : -width / 10,
            width: width / 10,
          }}
          mainViewStyle={{top: height / 24}}
          search={true}
          searchPress={() => setModalVisible(true)}
          searchStyle={{
            right: unReadNotifications > 0 ? width / 4.3 : width / 4.8,
          }}
        />
      </ImageBackground>

      {checkValue != {} && checkValue?.length > 0 && header == 'Monthly' ? (
        <Text style={styles.monthlyTotal}>
          Total Monthly Leads ({requests.monthlyCount})
        </Text>
      ) : null}

      {loading ? (
        <View style={styles.loadView}>
          <ActivityIndicator
            style={styles.activityIndicator}
            color={COLORS.purple}
          />
        </View>
      ) : checkValue != {} && checkValue?.length > 0 ? (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={checkValue}
          contentContainerStyle={{paddingVertical: 2}}
          extraData={checkValue}
          onEndReached={() => setScrollEnd(true)}
          onMomentumScrollEnd={() => {
            scrollEnd && currentPage < totalPages ? handleLoadMore() : null;
            setScrollEnd(false);
          }}
          onEndReachedThreshold={0.1}
          ListFooterComponent={() => {
            return loadingMore ? (
              <View style={styles.flatListFooterView}>
                <ActivityIndicator color={COLORS.purple} size={'large'} />

                <Text style={styles.flatListFooterText}>Loading...</Text>
              </View>
            ) : (
              <View style={styles.flatListFooterBottomView}></View>
            );
          }}
          renderItem={({item}) => (
            <LeadCard
              viewStyle={{
                marginBottom: 15,
              }}
              lead={item}
              assignPermission={assignPermission}
              onPress={() => {
                navigation.navigate('leadDetails', {
                  requestID: item.Request.id,
                  type: type,
                });
                clearRequests();
              }}
              onAssignmentPress={() => {
                navigation.navigate('Assignments', {lead: item});
                clearRequests();
              }}
              onReplyPress={() => {
                navigation.navigate('Message', {lead: item});
              }}
              type={type}
            />
          )}></FlatList>
      ) : (
        <View style={styles.emptyView}>
          <Text style={styles.emptyText}>No Content Found</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'Monthly Leads');
  return {
    notifications: state.settingDataReducer?.notifications?.data,
    systemUser: state.authReducer?.systemUser?.data,
  };
};

const mapDispatchToProps = dispatch => {
  return bindActionCreators({getNotifications}, dispatch);
};

export default connect(mapStateToProps, mapDispatchToProps)(LeadsByType);
