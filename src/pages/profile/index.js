import React from 'react';
import {View, Dimensions, ImageBackground} from 'react-native';
import Header from '../../components/header';
import styles from './styles';

const Profile = () => {
  const {width, height} = Dimensions.get('window');

  return (
    <View style={styles.mainView}>
      <ImageBackground
        style={{marginBottom: height / 30, height: height / 10}}
        source={require('../../../assets/images/rectangle.png')}>
        <Header leftText={''} centerText="Profile" mainViewStyle={{top: 15}} />
      </ImageBackground>
    </View>
  );
};

export default Profile;
