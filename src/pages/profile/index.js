import React from 'react';
import {
  Dimensions,
  ImageBackground,
  SafeAreaView,
  Platform,
  View,
  Image,
  Text,
  ScrollView,
} from 'react-native';
import {connect} from 'react-redux';
import Header from '../../components/header';
import Input from '../../components/input';
import styles from './styles';

const Profile = props => {
  const {navigation} = props;
  const {height} = Dimensions.get('window');

  return (
    <SafeAreaView style={styles.mainView}>
      <ImageBackground
        resizeMode="stretch"
        style={{
          bottom: Platform.OS == 'android' ? height / 50 : height / 18,
          height: Platform.OS == 'android' ? height / 8 : height / 9,
        }}
        source={require('../../../assets/images/menuRectangle.png')}>
        <Header
          leftIcon
          leftPress={() => navigation.goBack()}
          centerText="Profile"
          mainViewStyle={{top: height / 24}}
        />
      </ImageBackground>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: height / 12}}>
        <View style={styles.view1}>
          <Image
            style={styles.view1Image}
            source={require('../../../assets/images/guestImage.png')}
          />

          <Text style={styles.view1Text1}>{props.systemUser.name}</Text>

          <Text style={styles.view1Text2}>{props.systemUser.system_mail}</Text>
        </View>

        <View style={styles.view2}>
          <View style={styles.view3}>
            <Text style={styles.header}>Name</Text>

            <Input
              placeholder={props.systemUser.name ?? 'Name'}
              viewStyle={{...styles.inputView, marginTop: 0}}
              inputStyle={styles.input}
              multiline
              profile
            />
          </View>

          <View style={styles.view3}>
            <Text style={styles.header}>Username</Text>

            <Input
              placeholder={props.systemUser.username ?? 'Username'}
              viewStyle={{...styles.inputView, marginTop: 0}}
              inputStyle={styles.input}
              multiline
              profile
            />
          </View>

          <View style={styles.view3}>
            <Text style={styles.header}>System Mail</Text>

            <Input
              placeholder={props.systemUser.system_mail ?? 'System Mail'}
              viewStyle={styles.inputView}
              inputStyle={styles.input}
              multiline
              profile
            />
          </View>

          <View style={styles.view3}>
            <Text style={styles.header}>Personal Mail</Text>

            <Input
              placeholder={props.systemUser.personal_mail ?? 'Personal Mail'}
              viewStyle={styles.inputView}
              inputStyle={styles.input}
              multiline
              profile
            />
          </View>

          <View style={styles.view3}>
            <Text style={styles.header}>Work Mail</Text>

            <Input
              placeholder={props.systemUser.work_email ?? 'Work Mail'}
              viewStyle={styles.inputView}
              inputStyle={styles.input}
              multiline
              profile
            />
          </View>

          <View style={styles.view3}>
            <Text style={styles.header}>Personal Phone</Text>

            <Input
              placeholder={props.systemUser.personal_phone ?? 'Personal Phone'}
              viewStyle={styles.inputView}
              inputStyle={styles.input}
              multiline
              profile
            />
          </View>

          <View style={styles.view3}>
            <Text style={styles.header}>Dob</Text>

            <Input
              placeholder={props.systemUser.dob ?? 'Dob'}
              viewStyle={styles.inputView}
              inputStyle={styles.input}
              multiline
              profile
            />
          </View>

          <View style={styles.view3}>
            <Text style={styles.header}>Address</Text>

            <Input
              placeholder={props.systemUser.address ?? 'Address'}
              viewStyle={styles.inputView}
              inputStyle={styles.input}
              multiline
              profile
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'PROFILE');
  return {
    systemUser: state.authReducer?.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(Profile);
