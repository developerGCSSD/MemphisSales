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
import styles from './styles';
import { hidePhoneNumber } from '../../res/Methods';

export default function Call({ navigation, route: { params } }) {
  const [callStarted, setCallStarted] = useState(false);
  const [callSid, setCallSid] = useState('');

  const startCall = async () => {
    const clientPhoneNumber = params.clientPhoneNumber;
    const from = `client:${params.identity}`;
    const clientName = params.clientName;

    if (clientPhoneNumber == '') {
      return;
    }

    try {
      await RNTwilioPhone.startCall(clientPhoneNumber, clientName, from);
      setCallStarted(true);
    } catch (e) {
      console.log(e);
      navigation.goBack();
      setCallStarted(false);
    }
  };

  const onEndCall = () => {
    TwilioPhone.endCall(callSid);
    TwilioPhone.disconnectCall(callSid);
    RNCallKeep.endAllCalls();
    navigation.goBack();
  };

  useEffect(() => {
    startCall();
  }, []);

  useEffect(() => {
    RNCallKeep.addEventListener('endCall', ({ callUUID }) => {
      console.log('EventType.CallEnded', callUUID);
      onEndCall();
    });
    const subscriptions = [
      twilioPhoneEmitter.addListener(EventType.CallConnected, ({ callSid }) => {
        console.log('EventType.CallConnected,', callSid);
        setCallSid(callSid);
      }),
      twilioPhoneEmitter.addListener(EventType.CallDisconnected, () => {
        console.log('EventType.CallDisconnected');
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
