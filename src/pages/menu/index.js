import React from 'react';
import {
  View,
  ImageBackground,
  Dimensions,
  TouchableOpacity,
  Text,
  Image,
  SafeAreaView,
  Platform
} from 'react-native';
import { connect } from 'react-redux';
import { COLORS } from '../../res/colors';
import { removeUserSession } from '../../res/Methods';
import styles from './styles';

const Menu = props => {
  const { width, height } = Dimensions.get('window');
  const { navigation } = props;

  return (
    <SafeAreaView style={styles.mainView}>
      <ImageBackground
        style={{
          marginBottom: height / 30,
          height: Platform.OS == 'ios' ? height / 11.5 : height / 10,
          width: width,
          alignItems: 'center',
          justifyContent: 'center',
          padding: 10,
        }}
        source={require('../../../assets/images/rectangle.png')}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image source={require('../../../assets/images/user.png')}></Image>
          <Text style={{ color: COLORS.white, marginLeft: 10 }}>
            {props.systemData.name}
          </Text>
        </View>
      </ImageBackground>

      <TouchableOpacity
        onPress={() => {
          removeUserSession('userToken').then(() =>
            navigation.navigate('Login'),
          );
        }}
        style={{
          backgroundColor: COLORS.lightBlue,
          padding: 10,
          borderRadius: 10,
          width: width / 2,
          alignItems: 'center',
        }}>
        <Text style={{ color: 'white' }}>Logout</Text>
      </TouchableOpacity>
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
