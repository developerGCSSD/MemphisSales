import React from 'react';
import {
  View,
  ImageBackground,
  TouchableOpacity,
  Text,
  Image,
  SafeAreaView,
  Alert
} from 'react-native';
import MenuItem from '../../components/menuItem/menuItem';
import { removeUserSession } from '../../res/Methods';
import styles from './styles';
import { connect } from 'react-redux';

const DummyMenu = props => {
  const { navigation } = props;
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
          <Image
            style={styles.profileImage}
            source={require('../../../assets/images/guestImage.png')}></Image>

          <Text style={styles.profileName}>{props.systemData?.name}</Text>
        </View>
      </ImageBackground>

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
    </SafeAreaView>
  );
};


const mapStateToProps = state => {
  return {
    systemData: state.authReducer.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(DummyMenu);