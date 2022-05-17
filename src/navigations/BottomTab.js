import React from 'react';
import {Image} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Toast from 'react-native-toast-message';
import DashboardStack from './DashboardStack';
import MyLeadsStack from './MyLeadsStack';
import AddLeadStack from './AddLeadStack';
import ProfileStack from './ProfileStack';
import {COLORS} from '../res/colors';

export default function BottomTab({navigation}) {
  const Tab = createBottomTabNavigator();

  return (
    <>
      <Toast ref={ref => Toast.setRef(ref)} />

      <Tab.Navigator
        screenOptions={{
          tabBarHideOnKeyboard: true,
          unmountOnBlur: true,
          tabBarShowLabel: false,
          tabBarStyle: {
            backgroundColor:COLORS.white,
          },
        }}
        initialRouteName="DashboardStack">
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
            tabBarIcon: ({focused}) =>
              focused ? (
                <Image
                  style={{width: 25, height: 25}}
                  source={require('../../assets/images/dashboardBg.png')}
                />
              ) : (
                <Image
                  style={{width: 25, height: 25}}
                  source={require('../../assets/images/dashboard.png')}
                />
              ),
          }}
        />

        <Tab.Screen
          name="MyLeadsStack"
          component={MyLeadsStack}
          listeners={{
            tabPress: async e => {
              e.preventDefault();
              navigation.navigate('MyLeadsStack', {
                screen: 'MyLeads',
              });
            },
          }}
          options={{
            headerShown: false,
            tabBarIcon: ({focused}) =>
              focused ? (
                <Image
                  style={{width: 25, height: 25, right: 10, bottom: 2}}
                  source={require('../../assets/images/myLeadsBg.png')}
                />
              ) : (
                <Image
                  style={{width: 25, height: 25, right: 10, bottom: 2}}
                  source={require('../../assets/images/myLeads.png')}
                />
              ),
          }}
        />

        <Tab.Screen
          name="AddLeadStack"
          component={AddLeadStack}
          listeners={{
            tabPress: async e => {
              e.preventDefault();
              navigation.navigate('AddLeadStack', {
                screen: 'AddLead',
              });
            },
          }}
          options={{
            headerShown: false,
            tabBarIcon: ({focused}) =>
              focused ? (
                <Image
                  style={{width: 25, height: 25, right: 10, bottom: 2}}
                  source={require('../../assets/images/addLeadBg.png')}
                />
              ) : (
                <Image
                  style={{width: 25, height: 25, right: 10, bottom: 2}}
                  source={require('../../assets/images/addLead.png')}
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
            tabBarIcon: ({focused}) =>
              focused ? (
                <Image
                  style={{width: 25, height: 25}}
                  source={require('../../assets/images/profileBg.png')}
                />
              ) : (
                <Image
                  style={{width: 25, height: 25}}
                  source={require('../../assets/images/profile.png')}
                />
              ),
          }}
        />
      </Tab.Navigator>
    </>
  );
}
