import React from 'react';
import {
  View,
  ImageBackground,
  TouchableOpacity,
  Text,
  Image,
  SafeAreaView,
  ScrollView,
  Alert
} from 'react-native';
import { connect } from 'react-redux';
import MenuItem from '../../components/menuItem/menuItem';
import { removeUserSession } from '../../res/Methods';
import styles from './styles';

const Menu = props => {
  const { navigation } = props;
  const mangerPermission =
    props.systemData?.AccessPermissions['Leads Manager']?._read;
  const assignPermission =
    props.systemData?.AccessPermissions['Assign Sales Leads']?._update;
  const salesManagerReports =
    props.systemData?.AccessPermissions['Sales Manager Reports']?._read;
  const salesReports =
    props.systemData?.AccessPermissions['Sales Reports']?._read;

  return (
    <SafeAreaView style={styles.mainView}>
      <ImageBackground
        style={styles.imageBackground}
        source={require('../../../assets/images/menuRectangle.png')}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.rowView}>
          <Image
            style={styles.backImage}
            source={require('../../../assets/images/whiteBack.png')}></Image>

          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <View style={styles.profileView}>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <Image
              style={styles.profileImage}
              source={require('../../../assets/images/guestImage.png')}></Image>
          </TouchableOpacity>

          <Text style={styles.profileName}>{props.systemData?.name}</Text>
        </View>
      </ImageBackground>

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContentContainer}>
        {mangerPermission == 1 ? (
          <MenuItem
            title="My Department Requests"
            onPress={() => {
              navigation.navigate('DepartmentLeads');
            }}
          />
        ) : null}

        <MenuItem
          title="Pending Client Reply Requests"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Pending Client Reply',
              type: 4,
            });
          }}
        />

        <MenuItem
          title="Pending Operator Reply Requests"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Pending Operator Reply',
              type: 2,
            });
          }}
        />

        <MenuItem
          title="Completed/Archived Requests"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Completed/Archived',
              type: 10,
            });
          }}
        />

        <MenuItem
          title="Cancelled/Refunded Requests"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Cancelled/Refunded',
              type: 9,
            });
          }}
        />

        <MenuItem
          title="Refused by Operator Requests"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Refused by Operator',
              type: 7,
            });
          }}
        />

        <MenuItem
          title="Closed(Unconfirmed) Requests"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Closed(Unconfirmed)',
              type: 5,
            });
          }}
        />

        <MenuItem
          title="On Hold Requests"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'On Hold',
              type: 12,
            });
          }}
        />

        <MenuItem
          title="Pending Reminder Requests"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Pending Reminder',
              type: 3,
            });
          }}
        />

        <MenuItem
          title="Chat Archive Requests"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Chat Archive',
              type: 11,
            });
          }}
        />

        <MenuItem
          title="Deleted Requests"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Deleted',
              type: 8,
            });
          }}
        />

        <MenuItem
          title="Not Available Requests"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Not Available',
              type: 13,
            });
          }}
        />

        <MenuItem
          title="Availability Confirmed Requests"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Availability Confirmed',
              type: 14,
            });
          }}
        />

        <MenuItem
          title="Confirmed Files"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Confirmed Files',
              type: 1,
            });
          }}
        />

        <MenuItem
          title="Postponed Files"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Postponed Files',
              type: 400,
            });
          }}
        />

        <MenuItem
          title="Canceled Files"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Canceled Files',
              type: 500,
            });
          }}
        />

        {assignPermission == 1 ? (
          <MenuItem
            title="Assignments"
            onPress={() => {
              navigation.navigate('LeadsByType', {
                header: 'Assignments',
                type: 40,
              });
            }}
          />
        ) : null}

        <MenuItem
          title="Monthly Requests"
          onPress={() => {
            navigation.navigate('LeadsByType', {
              header: 'Monthly',
              type: 30,
            });
          }}
        />

        {salesManagerReports == 1 || salesReports == 1 ? (
          <MenuItem
            title="Reports"
            onPress={() => {
              navigation.navigate('Reports');
            }}
          />
        ) : null}

        <MenuItem
          title="Logout"
          opacityStyle={{ borderBottomWidth: 0 }}
          removeArrow
          onPress={() => {
            removeUserSession('userToken').then(() => {
              navigation.reset({
                index: 0,
                routes: [
                  {
                    name: 'Login',
                  },
                ],
              })
            });
          }}
        />

        <MenuItem
          title="Delete Account"
          opacityStyle={{ borderBottomWidth: 0 }}
          removeArrow
          onPress={() => {

            Alert.alert('Delete Account', 'Are you sure you want to delete this account?', [
              {
                text: 'Cancel',
                onPress: () => { },
                style: 'cancel',
              },
              {
                text: 'Confirm',
                onPress: () => {
                  Alert.alert('Confirmation', 'Your account will be deleted within 30 days');
                },
              },
            ]);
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