import React from 'react';
import { Text, Image, ImageBackground, SafeAreaView, View } from 'react-native';
import styles from './styles';
import Header from '../../components/header'
const Dummy = ({ navigation }) => {

  return (
    <SafeAreaView style={styles.mainView}>
      <ImageBackground
        style={styles.imageBackground}
        source={require('../../../assets/images/rectangle.png')}>
        <Header
          leftText={''}
          centerText="Dashboard"
          mainViewStyle={{ top: 15 }}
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

        <Text style={styles.text}>No leads have been assigned to you yet, please check back later</Text>
      </View>
    </SafeAreaView>
  );
};



export default Dummy
