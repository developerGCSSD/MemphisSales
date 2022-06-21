import React, { useState } from 'react';
import {
  View,
  Dimensions,
  ImageBackground,
  Platform,
  Text,
  TouchableOpacity,
} from 'react-native';
import SyncStorage from 'sync-storage';
import { Formik } from 'formik';
import * as yup from 'yup';
import { systemLogin } from '../../redux/actions/authActions';
import Input from '../../components/input';
import AuthButton from '../../components/authButton';
import styles from './styles';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import AwesomeAlert from 'react-native-awesome-alerts';
import { COLORS } from '../../res/colors';
import { storeUserSession } from '../../res/Methods';
import { joinMeeting } from '../ZoomMeeting/utils/zoomHelper'
const Login = props => {
  const { navigation } = props;
  const { width, height } = Dimensions.get('window');
  const [viewHeight, setViewHeight] = useState(height / 2.1);
  const [errorAlert, setErrorAlert] = useState(false);
  const [loading, setLoading] = useState(false);

  const initialValues = {
    username: '',
    password: '',
  };
  const validationSchema = yup.object().shape({
    username: yup.string().required('Username is required'),
    password: yup.string().required('Password is required'),
  });

  const find_dimesions = layout => {
    const { height } = layout;
    setViewHeight(height);
  };
  return (
    <Formik
      initialValues={initialValues}
      onSubmit={(values, { resetForm }) => {
        setLoading(true);
        const systemLoginData = {
          Staff: {
            username: values.username,
            password: values.password,
            device_token: SyncStorage.get('FCMToken'),
          },
        };
        props.systemLogin(
          systemLoginData,
          response => {
            setLoading(false);
            storeUserSession('userToken', response);
            resetForm({ values: initialValues, errors: {}, touched: {} });
            navigation.replace('BottomTab');
          },
          error => {
            setLoading(false);
            if (
              error?.data?.msg == 'Invalid password for this username.' ||
              error?.data?.msg == `This username doesn't exist`
            ) {
              setErrorAlert(true);
            }
          },
        );
      }}
      validationSchema={validationSchema}>
      {formikProps => (
        <ImageBackground
          source={require('../../../assets/images/login.png')}
          style={styles.mainView}>
          <AwesomeAlert
            show={errorAlert}
            showProgress={false}
            title="Invalid Credentials"
            closeOnTouchOutside={true}
            closeOnHardwareBackPress={true}
            showConfirmButton={true}
            confirmText="Ok"
            confirmButtonColor={COLORS.purple}
            onConfirmPressed={() => {
              setErrorAlert(false);
            }}
            contentStyle={styles.alertContent}
            confirmButtonStyle={styles.alertConfirmButton}
            confirmButtonTextStyle={styles.alertConfirmButtonText}
            onDismiss={() => setErrorAlert(false)}
          />

          <View
            style={{
              ...styles.layer1,
              height: Platform.OS == 'ios' ? viewHeight : viewHeight + 10,
            }}>
            <View
              style={{
                ...styles.layer2,
                height: Platform.OS == 'ios' ? viewHeight : viewHeight + 10,
              }}>
              <View style={styles.containerView}>
                <View
                  style={styles.layer3}
                  onLayout={event => {
                    find_dimesions(event.nativeEvent.layout);
                  }}>
                  <View style={styles.contentView}>
                    <Text style={styles.header}>Sign In</Text>

                    <Input
                      placeholder="Username"
                      inputStyle={styles.input}
                      value={formikProps.values.username}
                      onChangeText={formikProps.handleChange('username')}
                      nonEditable={loading}
                    />

                    {formikProps.errors.username &&
                      formikProps.touched.username ? (
                      <Text style={styles.errorText}>
                        {formikProps.errors.username}
                      </Text>
                    ) : null}

                    <Input
                      placeholder="Password"
                      secureTextEntry
                      viewStyle={styles.inputView}
                      value={formikProps.values.password}
                      onChangeText={formikProps.handleChange('password')}
                      nonEditable={loading}
                    />

                    {formikProps.errors.password &&
                      formikProps.touched.password ? (
                      <Text style={styles.errorText}>
                        {formikProps.errors.password}
                      </Text>
                    ) : null}

                    <TouchableOpacity style={styles.forgetOpacity}>
                      <Text style={styles.forgetText}>Forgot Password?</Text>
                    </TouchableOpacity>

                    <AuthButton
                      title="Sign In"
                      onPress={formikProps.handleSubmit}
                      loading={loading}
                    />


                    <AuthButton
                      title="Zoom Meeting"
                      onPress={() => joinMeeting().then(() => {
                        navigation.navigate('ZoomMeeting', {
                          sessionName: 'Test Session Name',
                          sessionPassword: '12345'
                        })
                      })}
                    />

                  </View>
                </View>
              </View>
            </View>
          </View>
        </ImageBackground>
      )}
    </Formik>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'LOGIN');
  return {
    systemData: state.authReducer.systemUser,
  };
};

const mapDispatchToProps = dispatch =>
  bindActionCreators({ systemLogin }, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(Login);
