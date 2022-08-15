import React, {useEffect, useState, useRef} from 'react';
import {
  View,
  Dimensions,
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
  const isFocused = useIsFocused();
  let flatListRef = useRef();
  const assignPermission =
    props.systemUser?.AccessPermissions['Assign Sales Leads']._update;
  const salesManagerReports =
    props.systemUser?.AccessPermissions['Sales Manager Reports']._read;
  const salesReports =
    props.systemUser?.AccessPermissions['Sales Reports']._read;

  useEffect(() => {
    if (!isFocused) return;

    flatListRef.current != undefined
      ? flatListRef.current.scrollToOffset({animated: true, offset: 0})
      : null;

    props.getNotifications(props.systemUser?.id, 1, props.systemUser?.token);
    props.getStatusCount(props.systemUser?.id, props.systemUser?.token);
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

  const search = () => {
    setModalVisible(!modalVisible);
    if (searchText?.length > 0) {
      navigation.navigate('Search', {
        searchText: searchText,
      });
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
          notifications
          notificationsCount={unReadNotifications}
          notificationsPress={() => navigation.navigate('Notifications')}
          notificationsViewStyle={{
            left: unReadNotifications > 0 ? width / 6 : width / 4.5,
            width: width / 8,
          }}
          mainViewStyle={{top: 15}}
          leftIconImage={require('../../../assets/images/search.png')}
          leftViewStyle={{bottom: 8}}
          leftPress={() => setModalVisible(true)}
          menu
          menuPress={() => navigation.navigate('Menu')}
        />
      </ImageBackground>

      <Modal
        onBackdropPress={() => {
          // setSearchText(null);
          // setText(null);
          setModalVisible(!modalVisible);
        }}
        isVisible={modalVisible}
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
          }}
          onSubmit={search}
          mainViewStyle={{
            backgroundColor: COLORS.white,
            width: width * 0.95,
            top: Platform.OS == 'ios' ? 10 : 0,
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
          image={require('../../../assets/images/postponed.png')}
          count={props.statusCount ? props.statusCount['F_4']?.Count : null} //backend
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
          image={require('../../../assets/images/canceled.png')}
          count={props.statusCount ? props.statusCount['F_5']?.Count : null} //backend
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
            //count={props.statusCount ? props.statusCount['monthly']?.Count : null}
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
