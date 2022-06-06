import React, { useEffect, useState } from 'react';
import { Image, Dimensions, Keyboard } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardStack from './DashboardStack';
import MyLeadsStack from './MyLeadsStack';
import AddLeadStack from './AddLeadStack';
import ProfileStack from './ProfileStack';
import MenuStack from './MenuStack';
import { COLORS } from '../res/colors';

export default function BottomTab({ navigation }) {
  const { width, height } = Dimensions.get('window');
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
        unmountOnBlur: true,
        tabBarShowLabel: false,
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
              height: keyboardIsOpen ? 0 : height / 6.5,
            }}
            source={require('../../assets/images/bottomTab.png')}
          />
        ),
      }}
      initialRouteName="DashboardStack">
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
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Image
                style={{ width: 25, height: 25, right: 10, bottom: 2 }}
                source={require('../../assets/images/myLeadsBg.png')}
              />
            ) : (
              <Image
                style={{ width: 25, height: 25, right: 10, bottom: 2 }}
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
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Image
                style={{ width: 25, height: 25, right: 10, bottom: 2 }}
                source={require('../../assets/images/addLeadBg.png')}
              />
            ) : (
              <Image
                style={{ width: 25, height: 25, right: 10, bottom: 2 }}
                source={require('../../assets/images/addLead.png')}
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
            navigation.navigate('DashboardStack', { screen: 'Dashboard' });
          },
        }}
        options={{
          headerShown: false,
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
        name="ProfileStack"
        component={ProfileStack}
        listeners={{
          tabPress: async e => {
            e.preventDefault();
            navigation.navigate('ProfileStack', { screen: 'Profile' });
          },
        }}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Image
                style={{ width: 25, height: 25, left: 10, bottom: 2 }}
                source={require('../../assets/images/profileBg.png')}
              />
            ) : (
              <Image
                style={{ width: 25, height: 25, left: 10, bottom: 2 }}
                source={require('../../assets/images/profile.png')}
              />
            ),
        }}
      />

      <Tab.Screen
        name="MenuStack"
        component={MenuStack}
        listeners={{
          tabPress: async e => {
            e.preventDefault();
            navigation.navigate('MenuStack', { screen: 'Menu' });
          },
        }}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Image
                style={{ width: 25, height: 25, bottom: 2 }}
                source={require('../../assets/images/menuBg.png')}
              />
            ) : (
              <Image
                style={{ width: 25, height: 25, bottom: 2 }}
                source={require('../../assets/images/menu.png')}
              />
            ),
        }}
      />
    </Tab.Navigator>
  );
}
