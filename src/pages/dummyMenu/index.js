import React from 'react';
import {
  View,
  ImageBackground,
  TouchableOpacity,
  Text,
  Image,
  SafeAreaView,
  Dimensions,
  Platform,
} from 'react-native';
import MenuItem from '../../components/menuItem/menuItem';
import {removeUserSession} from '../../res/Methods';
import styles from './styles';
import {connect} from 'react-redux';
import deleteAccount from '../../apis/auth/deleteAccount';
const DummyMenu = props => {
  const {navigation} = props;
  const {height} = Dimensions.get('window');
  const clearSessionAndNavigate = () => {
    removeUserSession('userToken').then(() => {
      navigation.reset({
        index: 0,
        routes: [
          {
            name: 'Login',
          },
        ],
      });
    });
  };

  return (
    <SafeAreaView style={styles.mainView}>
      <ImageBackground
        resizeMode="stretch"
        style={styles.imageBackground}
        source={require('../../../assets/images/rectangle.png')}>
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

      <View
        style={{
          bottom: Platform.OS == 'ios' ? height / 24 : 0,
          top: Platform.OS == 'ios' ? 0 : height / 50,
        }}>
        <MenuItem
          title="Delete Account"
          removeArrow
          onPress={() =>
            deleteAccount(props.systemData?.id, clearSessionAndNavigate)
          }
        />

        <MenuItem
          title="Logout"
          opacityStyle={{borderBottomWidth: 0}}
          removeArrow
          onPress={clearSessionAndNavigate}
        />
      </View>
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  return {
    systemData: state.authReducer.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(DummyMenu);
