import React from 'react';
import {
  View,
  ImageBackground,
  Dimensions,
  TouchableOpacity,
  Text,
  Image,
  SafeAreaView,
  Platform,
  ScrollView,
} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import {connect} from 'react-redux';
import {COLORS} from '../../res/colors';
import {removeUserSession} from '../../res/Methods';
import styles from './styles';

const Menu = props => {
  const {width, height} = Dimensions.get('window');
  const {navigation} = props;

  console.log(props.systemData);
  return (
    <SafeAreaView style={styles.mainView}>
      <ImageBackground
        style={{
          marginBottom: height / 30,
          height: Platform.OS == 'ios' ? height / 11.5 : height / 10,
          width: width,
          justifyContent: 'center',
          padding: 10,
        }}
        source={require('../../../assets/images/rectangle.png')}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 10,
          }}>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <Image
              style={{width: 50, height: 50}}
              source={require('../../../assets/images/guestImage.png')}></Image>
          </TouchableOpacity>

          <Text style={{fontSize: 12, color: COLORS.white, marginLeft: 10}}>
            {props.systemData.name}
          </Text>
        </View>
      </ImageBackground>

      <DropShadow
        style={{
          shadowColor: COLORS.darkBlack,
          shadowOffset: {width: 3, height: 3},
          shadowOpacity: 0.2,
          shadowRadius: 5,
        }}>
        <TouchableOpacity
          onPress={() => {
            removeUserSession('userToken').then(() =>
              navigation.navigate('Login'),
            );
          }}
          style={{
            flexDirection: 'row',
            backgroundColor: COLORS.white,
            alignItems: 'center',
            paddingHorizontal: 20,
            paddingVertical: 15,
            borderRadius: 10,
            width: width * 0.9,
            borderBottomColor: COLORS.lightBlue,
            borderBottomWidth: 1,
            marginBottom: 15,
          }}>
          <Image
            style={{width: 15, height: 15, marginRight: 10}}
            source={require('../../../assets/images/logout.png')}></Image>

          <Text style={{color: 'black'}}>Logout</Text>
        </TouchableOpacity>
      </DropShadow>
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
