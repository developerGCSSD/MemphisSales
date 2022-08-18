import React, {useState, useEffect} from 'react';
import {
  Text,
  Dimensions,
  SafeAreaView,
  ImageBackground,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import Toast from 'react-native-toast-message';
import {connect} from 'react-redux';
import GetTemplateMessage from '../../apis/sms/getTemplateMessage';
import LoadingModal from '../../components/loadingModal';
import GetTemplates from '../../apis/sms/getTemplates';
import AuthButton from '../../components/authButton';
import Dropdown from '../../components/dropdown';
import SendSMS from '../../apis/sms/sendSMS';
import Header from '../../components/header';
import Input from '../../components/input';
import {COLORS} from '../../res/colors';
import styles from './styles';

const SMS = props => {
  const {navigation, route} = props;
  const lead = route.params?.lead;
  const isCustom = route.params?.isCustom;
  const templateDisable = route.params?.templateDisable;
  const {height} = Dimensions.get('window');
  const [templates, setTemplates] = useState(null);
  const [templateOpen, setTemplateOpen] = useState(false);
  const [loadingModal, setLoadingModal] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [templateError, setTemplateError] = useState('');
  const [smsError, setSmsError] = useState('');
  const [sms, setSms] = useState('');

  useEffect(() => {
    if (isCustom == false) {
      GetTemplates(props.systemUser.token)
        .then(response => {
          setTemplates([{value: 0, label: ''}, ...response?.events]);
        })
        .catch(error => console.error('GetTemplates Call', error));
    }
  }, []);

  const getMessage = selectedItem => {
    GetTemplateMessage(
      selectedItem.value,
      lead?.Request?.id,
      props.systemUser.token,
    )
      .then(response => {
        setLoadingModal(false);
        setSms(response.message);
      })
      .catch(error => {
        console.error('GetTemplateMessage Call', error);
        setLoadingModal(false);
      });
  };

  return (
    <SafeAreaView style={styles.mainView}>
      <LoadingModal isVisible={loadingModal} />

      <ImageBackground
        style={styles.imageBackground}
        source={require('../../../assets/images/rectangle.png')}>
        <Header
          leftIcon
          leftText="Back"
          leftPress={() => navigation.goBack()}
          centerText="SMS"
          mainViewStyle={{top: 15}}
        />
      </ImageBackground>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}>
        {isCustom == false ? (
          <>
            <Text style={styles.text1}>SMS Template*</Text>

            <Dropdown
              zIndex={1000}
              placeholder="Choose Template"
              open={templateOpen}
              value={selectedTemplate}
              items={
                templates?.map(item => {
                  return {label: item.name, value: item.id};
                }) ?? []
              }
              onSelectItem={selectedItem => {
                setTemplateError(false);
                setSmsError(false);
                if (selectedItem.value == 0) setSelectedTemplate(null);
                else {
                  setSelectedTemplate(selectedItem);
                  setLoadingModal(true);
                  getMessage(selectedItem);
                }
              }}
              setOpen={setTemplateOpen}
              setValue={setSelectedTemplate}
              multiple={false}
            />
          </>
        ) : (
          <Text style={styles.text2}>
            You can attach the following link to your sms text for further
            communication{'\n'}
            <TouchableOpacity
              onPress={() => {
                Clipboard.setString(lead?.Request?.sms_commnuication_link);
                Toast.show({
                  position: 'bottom',
                  bottomOffset:
                    Platform.OS == 'android' ? height / 20 : height / 16.5,
                  type: 'success',
                  text1: 'Copy',
                  text2: 'Communication link have been copied successfully',
                });
              }}>
              <Text selectable={true} style={styles.text2}>
                {lead?.Request?.sms_commnuication_link}
              </Text>
            </TouchableOpacity>
          </Text>
        )}

        {templateError ? (
          <Text style={styles.errorText}>Template is Required</Text>
        ) : null}

        <Text
          style={{
            ...styles.text1,
            marginTop: 15,
          }}>
          SMS*
        </Text>

        <Input
          placeholder="Enter Your SMS"
          viewStyle={styles.inputView}
          inputStyle={styles.input}
          value={sms}
          onChangeText={value => {
            setSms(value);
            setSmsError(false);
          }}
          multiline
          nonEditable={!isCustom && templateDisable}
        />

        {smsError ? (
          <Text style={styles.errorText}>SMS is required</Text>
        ) : null}

        <AuthButton
          title="Send"
          onPress={() => {
            if (sms == null || sms.trim().length == 0) setSmsError(true);
            if (selectedTemplate == null && isCustom == false)
              setTemplateError(true);
            else {
              setButtonLoading(true);
              SendSMS(
                lead?.Request?.id,
                {
                  is_custom: isCustom,
                  message: sms,
                  staff_id: props.systemUser.id,
                },
                props.systemUser.token,
              )
                .then(() => {
                  setButtonLoading(false);
                  Toast.show({
                    position: 'bottom',
                    bottomOffset:
                      Platform.OS == 'android' ? height / 15 : height / 11.5,
                    type: 'success',
                    text1: 'Send SMS',
                    text2: `SMS have been sent successfully `,
                  });
                  navigation.goBack();
                })
                .catch(error => {
                  console.error('sendSMS Call', error);
                  setButtonLoading(false);
                });
            }
          }}
          loading={buttonLoading}
          textStyle={styles.sendText}
          buttonStyle={{
            ...styles.sendOpacity,
            backgroundColor: buttonLoading ? COLORS.lightGrey1 : COLORS.blue,
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'SMS');
  return {
    systemUser: state.authReducer?.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(SMS);
