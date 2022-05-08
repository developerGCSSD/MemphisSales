import React, {useEffect} from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';

const Splash = props => {
  const {navigation} = props;

  useEffect(() => {
    setTimeout(() => navigation.replace('BottomTab'), 3000);
  }, []);

  return (
    <View style={styles.mainView}>
      <Image
        style={styles.image}
        source={require('../../../assets/images/logo.png')}
      />
    </View>
  );
};

export default Splash;
