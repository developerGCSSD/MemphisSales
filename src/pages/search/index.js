import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  Dimensions,
  SafeAreaView,
  ImageBackground,
  Platform,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import {connect} from 'react-redux';
import GetSearchData from '../../apis/dashboard/search';
import LeadCard from '../../components/leadCard';
import Header from '../../components/header';
import {COLORS} from '../../res/colors';
import styles from './styles';

const Search = props => {
  const {navigation, route} = props;
  const {width, height} = Dimensions.get('window');
  const searchText = route.params.searchText;
  const [requests, setRequests] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [scrollEnd, setScrollEnd] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const assignPermission =
    props.systemUser?.AccessPermissions['Assign Sales Leads']._update;
  let flatListRef = useRef();

  useEffect(() => {
    getSearch();
  }, []);

  useEffect(() => {
    currentPage <= totalPages ? getSearch() : setLoadingMore(false);
  }, [currentPage]);

  const getSearch = () => {
    GetSearchData(searchText, currentPage, 10, props.systemUser.token)
      .then(searchData => {
        setLoading(false);
        const obj = JSON.parse(JSON.stringify(searchData));
        obj.requests = requests?.requests
          ? [...requests.requests, ...searchData.requests]
          : searchData.requests;
        setRequests(obj);
        setTotalPages(searchData.numberOfPages);
      })
      .catch(error => {
        setLoading(false);
        console.error('GetSearchData Call', error);
      });
  };

  const handleLoadMore = () => {
    setCurrentPage(currentPage + 1);
    setLoadingMore(true);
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
          leftIcon
          leftText="Back"
          leftPress={() => navigation.goBack()}
          centerText="Search"
          mainViewStyle={{top: 15}}
        />
      </ImageBackground>

      <>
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
          <Text style={{color: COLORS.black, fontSize: 12}}>
            "{searchText}"
          </Text>
        </Text>

        {loading ? (
          <View style={styles.loadView}>
            <ActivityIndicator color={COLORS.purple} />
          </View>
        ) : requests?.requests?.length > 0 ? (
          <FlatList
            ref={flatListRef}
            showsVerticalScrollIndicator={false}
            style={{marginTop: 10}}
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
                  marginBottom:
                    requests.requests.length - 1 == index ? height / 12 : 15,
                }}
                lead={item}
                assignPermission={assignPermission}
                onPress={() =>
                  navigation.navigate('leadDetails', {
                    lead: item,
                    statuses: requests.statuses ?? [],
                    smsMaxCount: requests.max_sms_count,
                    templateDisable: requests.sms_disabled_template,
                  })
                }
                type={item.Request.request_status_id}
                onAssignmentPress={() => {
                  navigation.navigate('Assignments', {
                    lead: item,
                  });
                }}
                onReplyPress={() => {
                  navigation.navigate('Message', {lead: item});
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
    systemUser: state.authReducer?.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(Search);
