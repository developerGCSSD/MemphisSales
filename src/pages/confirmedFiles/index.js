import React from 'react';
import {
  ImageBackground,
  Dimensions,
  SafeAreaView,
  Platform,
} from 'react-native';
import Header from '../../components/header';
import styles from './styles';

const ConfirmedFiles = () => {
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
          leftText={''}
          centerText="Confirmed Files"
          mainViewStyle={{top: 15}}
        />
      </ImageBackground>
    </SafeAreaView>
  );
};

export default ConfirmedFiles;
