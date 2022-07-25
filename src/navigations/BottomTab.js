import React, {useEffect, useState} from 'react';
import {Image, Dimensions, Keyboard, Text} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import DashboardStack from './DashboardStack';
import PendingClientReplyStack from './PendingClientReplyStack';
import MonthlyLeadsStack from './MonyhlyLeadsSatck';
import UnassignedStack from './UnassignedStack';
import MenuStack from './MenuStack';
import {COLORS} from '../res/colors';
import {connect} from 'react-redux';

const BottomTab = props => {
  const {width, height} = Dimensions.get('window');
  const {navigation} = props;
  const [keyboardIsOpen, setKeyboardIsOpen] = useState(false);
  const assignPermission =
    props.systemUser?.AccessPermissions['Assign Sales Leads']._update;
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
        name="UnassignedStack"
        component={UnassignedStack}
        listeners={{
          tabPress: async e => {
            e.preventDefault();
            if (assignPermission == 1) {
              navigation.reset({
                index: 0,
                routes: [
                  {
                    name: 'UnassignedStack',
                  },
                ],
              });
            }
          },
        }}
        options={{
          headerShown: false,
          tabBarLabel: ({focused}) => {
            return (
              <Text
                style={{
                  fontSize: 10,
                  left: width / 12,
                  bottom: 5,
                  width: width * 0.25,
                  color:
                    assignPermission == 0
                      ? 'rgba(0,0,0,0.3)'
                      : focused
                      ? COLORS.blue
                      : COLORS.grey1,
                }}>
                Unassigned
              </Text>
            );
          },

          tabBarIcon: ({focused}) =>
            assignPermission == 0 ? (
              <Image
                style={{width: 20, height: 20, bottom: 2, left: 12}}
                source={require('../../assets/images/dimmedUnassignedRequests.png')}
              />
            ) : focused ? (
              <Image
                style={{width: 20, height: 20, bottom: 2, left: 12}}
                source={require('../../assets/images/unassignedRequestsBg.png')}
              />
            ) : (
              <Image
                style={{width: 20, height: 20, bottom: 2, left: 12}}
                source={require('../../assets/images/unassignedRequests.png')}
              />
            ),
        }}
      />

      <Tab.Screen
        name="MonthlyLeadsStack"
        component={MonthlyLeadsStack}
        listeners={{
          tabPress: async e => {
            e.preventDefault();
            navigation.reset({
              index: 0,
              routes: [
                {
                  name: 'MonthlyLeadsStack',
                },
              ],
            });
          },
        }}
        options={{
          headerShown: false,
          tabBarLabel: 'Monthly',
          tabBarLabelStyle: {left: 5, bottom: 5},
          tabBarIcon: ({focused}) =>
            focused ? (
              <Image
                style={{width: 20, height: 20, left: 5, bottom: 2}}
                source={require('../../assets/images/monthlyLeadsBg.png')}
              />
            ) : (
              <Image
                style={{width: 20, height: 20, left: 5, bottom: 2}}
                source={require('../../assets/images/monthlyLeads.png')}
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
            navigation.reset({
              index: 0,
              routes: [
                {
                  name: 'DashboardStack',
                  params: {
                    type: 6,
                  },
                },
              ],
            });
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
        component={PendingClientReplyStack}
        listeners={{
          tabPress: async e => {
            e.preventDefault();
            navigation.reset({
              index: 0,
              routes: [
                {
                  name: 'PendingClientReplyStack',
                },
              ],
            });
          },
        }}
        options={{
          headerShown: false,
          tabBarLabel: 'Pending Client',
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
        name="MenuStack"
        component={MenuStack}
        listeners={{
          tabPress: async e => {
            e.preventDefault();
            navigation.reset({
              index: 0,
              routes: [
                {
                  name: 'MenuStack',
                },
              ],
            });
          },
        }}
        options={{
          headerShown: false,
          tabBarLabel: 'Menu',
          tabBarLabelStyle: {bottom: 5},
          tabBarIcon: ({focused}) =>
            focused ? (
              <Image
                style={{
                  width: 20,
                  height: 20,
                  resizeMode: 'contain',
                  bottom: 1,
                }}
                source={require('../../assets/images/menuBg.png')}
              />
            ) : (
              <Image
                style={{
                  width: 20,
                  height: 20,
                  resizeMode: 'contain',
                  bottom: 1,
                }}
                source={require('../../assets/images/menu.png')}
              />
            ),
        }}
      />
    </Tab.Navigator>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'BottomTab');
  return {
    systemUser: state.authReducer?.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(BottomTab);
