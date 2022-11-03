import React, {useRef, useState} from 'react';
import {
  View,
  SafeAreaView,
  Text,
  TouchableOpacity,
  ImageBackground,
  Platform,
  Dimensions,
} from 'react-native';
import {Formik} from 'formik';
import * as yup from 'yup';
import AuthButton from '../../components/authButton';
import Input from '../../components/input';
import styles from './styles';
import Header from '../../components/header';
import PhoneInput from 'react-native-phone-number-input';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import DateTimePicker from 'react-native-modal-datetime-picker';
import RegisterUser from '../../apis/auth/register';
import Toast from 'react-native-toast-message';

const Register = props => {
  const {navigation} = props;
  const {height} = Dimensions.get('window');
  const [loading, setLoading] = useState(false);
  const [isDateModalVisible, setDateModalVisible] = useState(false);
  const phoneInput = useRef();

  const initialValues = {
    name: '',
    dateOfBirth: '',
    phoneNumber: '',
    email: '',
    address: '',
    username: '',
    password: '',
    confirmPassword: '',
  };
  const validationSchema = yup.object().shape({
    name: yup.string().required('Name is required'),
    dateOfBirth: yup.date().required('Date of birth is required'),
    phoneNumber: yup
      .string()
      .required('Phone number is required')
      .test('Phone number is invalid', 'Phone number is invalid', value =>
        phoneInput.current.isValidNumber(value),
      ),
    email: yup.string().required('Email is required').email('Email is invalid'),
    address: yup.string().required('Address is required'),
    username: yup.string().required('Username is required'),
    password: yup.string().required('Password is required'),
    confirmPassword: yup
      .string()
      .required('Confirm Password is required')
      .oneOf([yup.ref('password'), null], 'Passwords must match'),
  });

  const handleRegistration = values => {
    setLoading(true);
    RegisterUser(values)
      .then(res => {
        Toast.show({
          position: 'bottom',
          bottomOffset: styles.toastOffset,
          type: 'success',
          text1: 'Register',
          text2: 'Registered Successfully',
        });
        navigation.goBack();
      })
      .catch(err => {
        console.log(err);
        Toast.show({
          position: 'bottom',
          bottomOffset: styles.toastOffset,
          type: 'error',
          text1: 'Register',
          text2: 'Register failed',
        });
      })
      .finally(() => setLoading(false));
  };

  const ValidateInput = ({formikProps, inputType}) => {
    return formikProps.errors[inputType] && formikProps.touched[inputType] ? (
      <Text style={styles.errorText}>{formikProps.errors[inputType]}</Text>
    ) : null;
  };
  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleRegistration}
      validationSchema={validationSchema}>
      {formikProps => (
        <SafeAreaView style={styles.contentView}>
          <ImageBackground
            resizeMode="stretch"
            style={styles.imageBackground}
            source={require('../../../assets/images/rectangle.png')}>
            <Header
              centerText="Register"
              mainViewStyle={{top: height / 24}}
              leftIconImage={require('../../../assets/images/whiteBack.png')}
              leftPress={() => navigation.goBack()}
            />
          </ImageBackground>

          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollView}>
            <Input
              placeholder="Full Name"
              inputStyle={styles.input}
              value={formikProps.values.name}
              onChangeText={formikProps.handleChange('name')}
              nonEditable={loading}
              viewStyle={styles.inputView}
            />

            <ValidateInput formikProps={formikProps} inputType={'name'} />

            <Input
              placeholder="Username"
              inputStyle={styles.input}
              value={formikProps.values.username}
              onChangeText={formikProps.handleChange('username')}
              nonEditable={loading}
              viewStyle={styles.inputView}
            />

            <ValidateInput formikProps={formikProps} inputType={'username'} />

            <Input
              placeholder="Email"
              keyboardType="email-address"
              inputStyle={styles.input}
              value={formikProps.values.email}
              onChangeText={formikProps.handleChange('email')}
              nonEditable={loading}
              viewStyle={styles.inputView}
            />

            <ValidateInput formikProps={formikProps} inputType={'email'} />

            <Input
              placeholder="Password"
              secureTextEntry
              viewStyle={styles.inputView}
              value={formikProps.values.password}
              onChangeText={formikProps.handleChange('password')}
              nonEditable={loading}
            />

            <ValidateInput formikProps={formikProps} inputType={'password'} />

            <Input
              placeholder="Confirm Password"
              secureTextEntry
              viewStyle={styles.inputView}
              value={formikProps.values.confirmPassword}
              onChangeText={formikProps.handleChange('confirmPassword')}
              nonEditable={loading}
            />

            <ValidateInput
              formikProps={formikProps}
              inputType={'confirmPassword'}
            />

            <PhoneInput
              ref={phoneInput}
              containerStyle={styles.phoneInputContainer}
              textContainerStyle={styles.phoneInputTextContainer}
              countryPickerButtonStyle={styles.countryPickerButton}
              textInputStyle={styles.phoneInputTextInput}
              codeTextStyle={styles.phoneInputCodeText}
              value={formikProps.values.phone}
              defaultCode={'EG'}
              layout="first"
              onChangeFormattedText={text => {
                formikProps.setFieldValue('phoneNumber', text);
              }}
              countryPickerProps={{
                withAlphaFilter: true,
              }}
              placeholder={'Phone Number'}
            />

            <ValidateInput
              formikProps={formikProps}
              inputType={'phoneNumber'}
            />

            <DateTimePicker
              isVisible={isDateModalVisible}
              mode="date"
              date={new Date()}
              maximumDate={new Date()}
              display={Platform.OS == 'ios' ? 'inline' : null}
              onConfirm={date => {
                setDateModalVisible(false);
                formikProps.setFieldValue(
                  'dateOfBirth',
                  new Date(date).toISOString().slice(0, 10),
                );
              }}
              onCancel={() => setDateModalVisible(false)}
            />

            <TouchableOpacity onPress={() => setDateModalVisible(true)}>
              <View pointerEvents="none">
                <Input
                  placeholder="Date of Birth"
                  inputStyle={styles.input}
                  value={formikProps.values.dateOfBirth}
                  onChangeText={formikProps.handleChange('dateOfBirth')}
                  nonEditable={true}
                  viewStyle={{width: '100%', ...styles.inputView}}
                />
              </View>
            </TouchableOpacity>

            <ValidateInput
              formikProps={formikProps}
              inputType={'dateOfBirth'}
            />

            <Input
              placeholder="Address"
              inputStyle={styles.input}
              value={formikProps.values.address}
              onChangeText={formikProps.handleChange('address')}
              nonEditable={loading}
              viewStyle={styles.inputView}
            />

            <ValidateInput formikProps={formikProps} inputType={'address'} />
          </KeyboardAwareScrollView>
          <AuthButton
            buttonStyle={styles.buttonStyle}
            title="Register"
            onPress={formikProps.handleSubmit}
            loading={loading}
          />
        </SafeAreaView>
      )}
    </Formik>
  );
};

export default Register;
