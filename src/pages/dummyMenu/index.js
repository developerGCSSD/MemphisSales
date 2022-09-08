import React from 'react';
import {
  View,
  ImageBackground,
  TouchableOpacity,
  Text,
  Image,
  SafeAreaView,
} from 'react-native';
import MenuItem from '../../components/menuItem/menuItem';
import { removeUserSession } from '../../res/Methods';
import styles from './styles';
import { connect } from 'react-redux';
import deleteAccount from '../../apis/auth/deleteAccount';
const DummyMenu = props => {
  const { navigation } = props;
  const clearSessionAndNavigate = () => {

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

  }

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
        onPress={clearSessionAndNavigate}

      />

      <MenuItem
        title="Delete Account"
        opacityStyle={{ borderBottomWidth: 0 }}
        removeArrow
        onPress={() => deleteAccount(props.systemData?.id, clearSessionAndNavigate)}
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