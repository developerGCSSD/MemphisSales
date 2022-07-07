import React from 'react';
import {
  View,
  ImageBackground,
  Dimensions,
  TouchableOpacity,
  Text,
  Image,
  SafeAreaView,
  Platform,
  ScrollView,
} from 'react-native';
import {connect} from 'react-redux';
import MenuItem from '../../components/menuItem/menuItem';
import {COLORS} from '../../res/colors';
import {removeUserSession} from '../../res/Methods';
import styles from './styles';

const Menu = props => {
  const {width, height} = Dimensions.get('window');
  const {navigation} = props;

  return (
    <SafeAreaView style={styles.mainView}>
      <ImageBackground
        style={{
          marginBottom: height / 30,
          height: Platform.OS == 'ios' ? height / 11.5 : height / 10,
          width: width,
          justifyContent: 'center',
          padding: 10,
        }}
        source={require('../../../assets/images/rectangle.png')}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 10,
          }}>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <Image
              style={{width: 50, height: 50}}
              source={require('../../../assets/images/guestImage.png')}></Image>
          </TouchableOpacity>

          <Text style={{fontSize: 12, color: COLORS.white, marginLeft: 10}}>
            {props.systemData?.name}
          </Text>
        </View>
      </ImageBackground>

      <ScrollView
        style={{width: width}}
        contentContainerStyle={{
          alignItems: 'center',
          paddingBottom: height / 12,
        }}>
        <MenuItem
          title="Cancelled/Refunded Requests"
          image={require('../../../assets/images/canceled.png')}
          imageStyle={{width: 16, height: 16}}
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Cancelled/Refunded',
              type: 9,
            });
          }}
        />

        <MenuItem
          title="Completed/Archived Requests"
          image={require('../../../assets/images/completed.png')}
          imageStyle={{width: 16, height: 16}}
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Completed/Archived',
              type: 10,
            });
          }}
        />

        <MenuItem
          title="Refused by Operator Requests"
          image={require('../../../assets/images/refused.png')}
          imageStyle={{width: 16, height: 16}}
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Refused by Operator',
              type: 7,
            });
          }}
        />

        <MenuItem
          title="Closed(Unconfirmed) Requests"
          image={require('../../../assets/images/closed.png')}
          imageStyle={{width: 16, height: 16}}
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Closed(Unconfirmed)',
              type: 5,
            });
          }}
        />

        <MenuItem
          title="On Hold Requests"
          image={require('../../../assets/images/hold.png')}
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'On Hold',
              type: 12,
            });
          }}
        />

        <MenuItem
          title="Pending Reminder Requests"
          image={require('../../../assets/images/reminder.png')}
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Pending Reminder',
              type: 3,
            });
          }}
        />

        <MenuItem
          title="Chat Archive Requests"
          image={require('../../../assets/images/archieve.png')}
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Chat Archive',
              type: 11,
            });
          }}
        />

        <MenuItem
          title="Deleted Requests"
          image={require('../../../assets/images/deleted.png')}
          imageStyle={{width: 16, height: 16}}
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Deleted',
              type: 8,
            });
          }}
        />

        <MenuItem
          title="Not Available Requests"
          image={require('../../../assets/images/unavailable.png')}
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Not Available',
              type: 13,
            });
          }}
        />

        <MenuItem
          title="Availability Confirmed Requests"
          image={require('../../../assets/images/available.png')}
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Availability Confirmed',
              type: 14,
            });
          }}
        />

        <MenuItem
          title="Logout"
          image={require('../../../assets/images/logout.png')}
          onPress={() => {
            removeUserSession('userToken').then(() => {
              navigation.navigate('Login');
            });
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'LOGIN');
  return {
    systemData: state.authReducer.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(Menu);
