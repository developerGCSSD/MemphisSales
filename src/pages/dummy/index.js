import React from 'react';
import {
  Text,
  Image,
  ImageBackground,
  SafeAreaView,
  View,
  Dimensions,
} from 'react-native';
import styles from './styles';
import Header from '../../components/header';
const Dummy = ({navigation}) => {
  const {height} = Dimensions.get('window');

  return (
    <SafeAreaView style={styles.mainView}>
      <ImageBackground
        resizeMode="stretch"
        style={styles.imageBackground}
        source={require('../../../assets/images/menuRectangle.png')}>
        <Header
          leftText={''}
          centerText="Dashboard"
          mainViewStyle={{top: height / 24}}
          leftIconImage={require('../../../assets/images/search.png')}
          menu
          menuPress={() => navigation.navigate('DummyMenu')}
        />
      </ImageBackground>

      <View style={styles.contentView}>
        <Image
          style={styles.image}
          source={require('../../../assets/images/logo.png')}
        />

        <Text style={styles.text}>
          No leads have been assigned to you yet, please check back later
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default Dummy;
