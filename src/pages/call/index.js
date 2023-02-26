import React, {useEffect, useState} from 'react';
import {SafeAreaView} from 'react-native';
import RNCallKeep from 'react-native-callkeep';
import {
  EventType,
  RNTwilioPhone,
  twilioPhoneEmitter,
  TwilioPhone,
} from 'react-native-twilio-phone';
import LoadingView from '../../components/loadingView';
import {COLORS} from '../../res/colors';
import CallUI from './callUI';
import {hidePhoneNumber} from '../../res/Methods';
import styles from './styles';
import { SaveUserCall } from '../../apis/twillio/saveUserCall';
export default function Call({navigation, route: {params}}) {
  const [callStarted, setCallStarted] = useState(false);
  const [callSid, setCallSid] = useState('');

  const startCall = async () => {
    const clientPhoneNumber = params.clientPhoneNumber;
    const from = `client:${params.identity}`;
    const clientName = params.clientName;
    const lead = params?.lead

    console.log("lead",lead);

    if (clientPhoneNumber == '') {
      return;
    }

    try {
      await RNTwilioPhone.startCall(clientPhoneNumber, clientName, from).then((res)=>{
        console.log("id after starting Call",res);
      })
      setCallStarted(true);
    } catch (e) {
      console.log("err while starting the call",e);
      navigation.goBack();
      setCallStarted(false);
    }
  };

  

  const saveUserCall = async (callID) => {

    await SaveUserCall(
      lead?.Client?.phone,
      lead?.Staff.name,
      lead?.Staff?.id,
      lead?.Request?.id,
      callID
      )

  }

  const onEndCall = () => {
    TwilioPhone.endCall(callSid);
    TwilioPhone.disconnectCall(callSid);
    RNCallKeep.endAllCalls();
    saveUserCall(callSid)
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
      twilioPhoneEmitter.addListener(EventType.CallConnected, ({callSid}) => {
        console.log('EventType.CallConnected,', callSid);
        console.log("Twilio calls",RNTwilioPhone.calls);
        setCallSid(callSid);
      }),
      twilioPhoneEmitter.addListener(EventType.CallConnected, data => {
        console.log('EventType.CallConnected data,', data);
      }),
      twilioPhoneEmitter.addListener(EventType.CallDisconnected, (data) => {
        console.log('EventType.CallDisconnected',data);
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
