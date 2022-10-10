import React, {useState, useEffect, createRef} from 'react';
import {
  View,
  Text,
  Dimensions,
  ImageBackground,
  ActivityIndicator,
  SafeAreaView,
  FlatList,
} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import {bindActionCreators} from 'redux';
import Modal from 'react-native-modal';
import {connect} from 'react-redux';
import GetDepartmentRequests from '../../apis/dashboard/getDepartmentRequests';
import {getNotifications} from '../../redux/actions/settingDataActions';
import FilterRequests from '../../apis/dashboard/filterRequests';
import LeadCard from '../../components/leadCard';
import Header from '../../components/header';
import Search from '../../components/search';
import Filter from '../../components/filter';
import {COLORS} from '../../res/colors';
import styles from './styles';

const DepartmentRequests = props => {
  const {navigation} = props;
  const {width, height} = Dimensions.get('window');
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
    props.systemUser?.AccessPermissions['Assign Sales Leads']?._update;
  const isFocused = useIsFocused();

  useEffect(() => {
    currentPage <= totalPages ? getRequests() : setLoadingMore(false);
  }, [currentPage]);

  useEffect(() => {
    if (!isFocused) return;
    props.getNotifications(props.systemUser?.id, 1, props.systemUser?.token);
  }, [isFocused]);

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

  const getRequests = () => {
    filter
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
          null,
          1,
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
      : GetDepartmentRequests(
          props.systemUser.id,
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
            console.error('GetDepartmentRequestsCall', error);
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
            top: Platform.OS == 'ios' ? 10 : 0,
          }}
        />
      </Modal>

      <ImageBackground
        style={styles.imageBackground}
        source={require('../../../assets/images/menuRectangle.png')}>
        <Header
          leftIcon
          leftViewStyle={{bottom: unReadNotifications ? 7 : 0}}
          leftPress={() => navigation.goBack()}
          rightImage={require('../../../assets/images/filter.png')}
          rightViewStyle={{
            right: unReadNotifications > 0 ? width / 2.8 : width / 3,
            width: width / 10,
          }}
          rightPress={() => {
            setCurrentPage(1);
            RBSheetRef.open();
          }}
          centerText={'My Department'}
          centerViewStyle={{
            width: '55%',
            right: width / 8,
          }}
          notifications
          notificationsCount={unReadNotifications}
          notificationsPress={() => navigation.navigate('Notifications')}
          notificationsViewStyle={{
            left: unReadNotifications > 0 ? -width / 7.5 : -width / 10,
            width: width / 8,
          }}
          mainViewStyle={{top: height/24}}
          search={true}
          searchPress={() => setModalVisible(true)}
          searchStyle={{
            right: unReadNotifications > 0 ? width / 4.3 : width / 4.8,
          }}
        />
      </ImageBackground>

      {loading ? (
        <View style={styles.loadView}>
          <ActivityIndicator
            style={{marginTop: height / 10}}
            color={COLORS.purple}
          />
        </View>
      ) : requests?.requests?.length > 0 ? (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={requests.requests}
          extraData={requests.requests}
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
                <Text style={styles.loadingText}>Loading...</Text>
              </View>
            ) : (
              <View style={styles.loadingBottomView}></View>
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
                  statuses: requests.statuses,
                  smsMaxCount: requests.max_sms_count,
                  templateDisable: requests.sms_disabled_template,
                })
              }
              onAssignmentPress={() => {
                navigation.navigate('Assignments', {lead: item});
              }}
              onReplyPress={() => {
                navigation.navigate('Message', {lead: item});
              }}
              type={item.Request.request_status_id}
              department={true}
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
  //console.log(state, 'Department requests');
  return {
    notifications: state.settingDataReducer?.notifications?.data,
    systemUser: state.authReducer?.systemUser?.data,
  };
};

const mapDispatchToProps = dispatch => {
  return bindActionCreators({getNotifications}, dispatch);
};

export default connect(mapStateToProps, mapDispatchToProps)(DepartmentRequests);
