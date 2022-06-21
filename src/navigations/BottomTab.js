import React, {useEffect, useState} from 'react';
import {Image, Dimensions, Keyboard} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import DashboardStack from './DashboardStack';
import MonthlyLeadsStack from './PendingClientReplyStack';
import ConfirmedFilesStack from './ConfirmedFilesStack';
import ProfileStack from './ProfileStack';
import DelegatedLeadsStack from './DelegatedLeadsStack';
import {COLORS} from '../res/colors';

export default function BottomTab({navigation}) {
  const {width, height} = Dimensions.get('window');
  const [keyboardIsOpen, setKeyboardIsOpen] = useState(false);
  const Tab = createBottomTabNavigator();

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      keyboardDidShow,
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      keyboardDidHide,
    );
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const keyboardDidShow = () => {
    setKeyboardIsOpen(true);
  };

  const keyboardDidHide = () => {
    setKeyboardIsOpen(false);
  };

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: COLORS.blue,
        tabBarInactiveTintColor: COLORS.grey1,
        unmountOnBlur: true,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          elevation: 0,
          borderTopWidth: 0,
        },
        tabBarBackground: () => (
          <Image
            style={{
              width: width,
              bottom: 45,
              height: keyboardIsOpen ? 0 : height / 7,
            }}
            source={require('../../assets/images/bottomTab.png')}
          />
        ),
      }}
      initialRouteName="DashboardStack">
      <Tab.Screen
        name="ConfirmedFilesStack"
        component={ConfirmedFilesStack}
        listeners={{
          tabPress: async e => {
            e.preventDefault();
            navigation.navigate('ConfirmedFilesStack', {
              screen: 'ConfirmedFiles',
            });
          },
        }}
        options={{
          headerShown: false,
          tabBarLabel: 'Files',
          tabBarLabelStyle: {bottom: 5},
          tabBarIcon: ({focused}) =>
            focused ? (
              <Image
                style={{width: 20, height: 20, bottom: 2}}
                source={require('../../assets/images/confirmedFilesBg.png')}
              />
            ) : (
              <Image
                style={{width: 20, height: 20, bottom: 2}}
                source={require('../../assets/images/confirmedFiles.png')}
              />
            ),
        }}
      />

      <Tab.Screen
        name="DelegatedLeadsStack"
        component={DelegatedLeadsStack}
        listeners={{
          tabPress: async e => {
            e.preventDefault();
            navigation.navigate('DelegatedLeadsStack', {
              screen: 'DelegatedLeads',
            });
          },
        }}
        options={{
          headerShown: false,
          tabBarLabel: 'Delegated',
          tabBarLabelStyle: {right: 10, bottom: 5},
          tabBarIcon: ({focused}) =>
            focused ? (
              <Image
                style={{width: 25, height: 25, right: 10, bottom: 2}}
                source={require('../../assets/images/delegateBg.png')}
              />
            ) : (
              <Image
                style={{width: 25, height: 25, right: 10, bottom: 2}}
                source={require('../../assets/images/delegate.png')}
              />
            ),
        }}
      />

      <Tab.Screen
        name="DashboardStack"
        component={DashboardStack}
        listeners={{
          tabPress: async e => {
            e.preventDefault();
            navigation.navigate('DashboardStack', {screen: 'Dashboard'});
          },
        }}
        options={{
          headerShown: false,
          tabBarLabel: '',
          tabBarIcon: () => (
            <Image
              style={{
                width: keyboardIsOpen ? 25 : 50,
                height: keyboardIsOpen ? 25 : 50,
                marginBottom: keyboardIsOpen ? 0 : 20,
              }}
              source={require('../../assets/images/dashboard.png')}
            />
          ),
        }}
      />

      <Tab.Screen
        name="PendingClientReplyStack"
        component={MonthlyLeadsStack}
        listeners={{
          tabPress: async e => {
            e.preventDefault();
            navigation.navigate('PendingClientReplyStack', {
              screen: 'PendingClientReply',
            });
          },
        }}
        options={{
          headerShown: false,
          tabBarLabel: 'Client',
          tabBarLabelStyle: {bottom: 5, left: 10},
          tabBarIcon: ({focused}) =>
            focused ? (
              <Image
                style={{
                  width: 20,
                  height: 20,
                  left: 10,
                  bottom: 2,
                  resizeMode: 'contain',
                }}
                source={require('../../assets/images/pendingClientReplyBg.png')}
              />
            ) : (
              <Image
                style={{
                  width: 20,
                  height: 20,
                  left: 10,
                  bottom: 2,
                  resizeMode: 'contain',
                }}
                source={require('../../assets/images/pendingClientReply.png')}
              />
            ),
        }}
      />

      <Tab.Screen
        name="ProfileStack"
        component={ProfileStack}
        listeners={{
          tabPress: async e => {
            e.preventDefault();
            navigation.navigate('ProfileStack', {screen: 'Profile'});
          },
        }}
        options={{
          headerShown: false,
          tabBarLabel: 'Profile',
          tabBarLabelStyle: {bottom: 5},
          tabBarIcon: ({focused}) =>
            focused ? (
              <Image
                style={{width: 20, height: 20, bottom: 1}}
                source={require('../../assets/images/profileBg.png')}
              />
            ) : (
              <Image
                style={{width: 20, height: 20, bottom: 1}}
                source={require('../../assets/images/profile.png')}
              />
            ),
        }}
      />
    </Tab.Navigator>
  );
}
