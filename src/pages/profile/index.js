import React from 'react';
import {
  Dimensions,
  ImageBackground,
  SafeAreaView,
  Platform,
} from 'react-native';
import Header from '../../components/header';
import styles from './styles';

const Profile = props => {
  const {navigation} = props;
  const {width, height} = Dimensions.get('window');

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
          leftPress={() => navigation.goBack()}
          centerText="Profile"
          mainViewStyle={{top: 15}}
        />
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Profile;
