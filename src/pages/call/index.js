import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native';
import RNCallKeep from 'react-native-callkeep';
import {
  EventType,
  RNTwilioPhone,
  twilioPhoneEmitter,
  TwilioPhone,
} from 'react-native-twilio-phone';
import LoadingView from '../../components/loadingView';
import { COLORS } from '../../res/colors';
import CallUI from './callUI';
import { hidePhoneNumber } from '../../res/Methods';
import styles from './styles';
import { SaveUserCall } from '../../apis/twillio/saveUserCall';
import { connect } from 'react-redux';

// function Call({ navigation, route: { params }, }) {
const Call = props => {
  const { navigation, route: { params } } = props;
  console.log("props.systemUser.token", props.systemUser.token);
  const [callStarted, setCallStarted] = useState(false);
  const [callSID, setCallSid] = useState('');
  const from = `client:${params.identity}`;
  const clientPhoneNumber = "+201289237239";
  // const clientPhoneNumber = params.clientPhoneNumber;
  const clientName = params.clientName;
  const lead = params?.lead
  const startCall = async () => {
    console.log("lead", lead);

    if (clientPhoneNumber == '') {
      return;
    }

    try {
      await RNTwilioPhone.startCall(clientPhoneNumber, clientName, from).then((res) => {
        console.log("id after starting Call", res);
      })
      setCallStarted(true);
    } catch (e) {
      console.log("err while starting the call", e);
      navigation.goBack();
      setCallStarted(false);
    }
  };




  const onEndCall = () => {
    SaveUserCall(
      clientPhoneNumber,
      from,
      lead?.Staff?.id,
      lead?.Request?.id,
      callSID,
      props.systemUser.token
    )
    TwilioPhone.endCall(callSID);
    TwilioPhone.disconnectCall(callSID);
    RNCallKeep.endAllCalls();
    navigation.goBack();
  };

  useEffect(() => {
    startCall();
  }, []);

  useEffect(() => {
    RNCallKeep.addEventListener('endCall', (data) => {
      console.log('EventType.CallEnded', data);
      onEndCall();
    });
    const subscriptions = [
      twilioPhoneEmitter.addListener(EventType.CallConnected, ({ callSid }) => {
        console.log("Twilio calls", RNTwilioPhone.calls);
        setCallSid(callSid);
        setCallSid(RNTwilioPhone.calls[0]?.sid);
        console.log('EventType.CallConnected,', callSID);
      }),

      twilioPhoneEmitter.addListener(EventType.CallDisconnected, (data) => {
        console.log('EventType.CallDisconnected', data);
        onEndCall();
      }),
      twilioPhoneEmitter.addListener(EventType.CallDisconnectedError, data => {
        console.log('EventType.CallDisconnectedError', data);
        onEndCall();
      }),

    ];

    return () => {
      subscriptions.map(subscription => {
        subscription.remove();
      });

      RNCallKeep.removeEventListener('endCall');
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {!callStarted ? (
        <LoadingView color={COLORS.white} />
      ) : (
        <CallUI
          clientPhoneNumber={hidePhoneNumber(params.clientPhoneNumber)}
          onEndCall={onEndCall}
        />
      )}
    </SafeAreaView>
  );
}
const mapStateToProps = state => {
  //console.log(state, 'SMS');
  return {
    systemUser: state.authReducer?.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(Call);
