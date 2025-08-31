import React, { useEffect, useState } from 'react';
import { Alert, SafeAreaView } from 'react-native';
import RNCallKeep from 'react-native-callkeep';
import {
  EventType,
  RNTwilioPhone,
  twilioPhoneEmitter,
  TwilioPhone,
} from 'react-native-twilio-phone';
import LoadingView from '../../components/loadingView';
import CallUI from './callUI';
import styles from './styles';
import { hidePhoneNumber } from '../../res/Methods';
import { COLORS } from '../../res/colors';
import { SaveUserCall } from '../../apis/twillio/saveUserCall';
import { RecordUserCall,GetRecordUserCall } from '../../apis/twillio/createCallRecord';
import { connect } from 'react-redux';
import SyncStorage from 'sync-storage'
const Call = props => {
  const { navigation, route: { params } } = props;
  const [callStarted, setCallStarted] = useState(false);
  const [callSID, setCallSid] = useState('');
  const from = `client:${params.identity}`;
  // const clientPhoneNumber = "+201289237239";
  // const clientPhoneNumber = "+201009562124";
  
  const clientPhoneNumber = params.clientPhoneNumber;
  const clientName = params.clientName;
  const lead = params?.lead

  const startCall = async () => {

    if (clientPhoneNumber == '') {
      return;
    }

    try {
      await RNTwilioPhone.startCall(clientPhoneNumber, clientName, from)
      setCallStarted(true);
    } catch (e) {
      console.log("err while starting the call", e);
      navigation.goBack();
      setCallStarted(false);
    }
  };


  const onEndCall = (callID) => {
    setTimeout(() => {
      GetRecordUserCall(!!callSID?callSID:callID,"GET").then((res)=>{
        console.log("GetRecordUserCall",res);
        SaveUserCall(
          clientPhoneNumber,
          from,
          lead?.Staff?.id,
          lead?.Request?.id,
          !!callSID?callSID:callID,
          res?.recordings[0]?.status == "processing"? "completed" : res?.recordings[0]?.status,
          res?.recordings[0]?.duration,
          res?.recordings[0]?.sid,
          res?.recordings[0]?.media_url,
          props.systemUser.token
        )
      })
    }, 800);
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
        console.log('RNTwilioPhone.calls[0]?.sid 1', RNTwilioPhone.calls[0]?.sid);
        console.log('RNTwilioPhone.calls[0]?.sid 2',callSid );
        SyncStorage.set("callSID",RNTwilioPhone.calls[0]?.sid)
        setCallSid(RNTwilioPhone.calls[0]?.sid);
        setCallSid(callSid);
        setTimeout(() => {
          RecordUserCall(callSid,"POST")
        }, 1500);
      }),

      twilioPhoneEmitter.addListener(EventType.CallDisconnected, ({ callSid }) => {
        console.log('EventType.CallDisconnected', callSid);
        onEndCall(callSid);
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
          onEndCall={()=>onEndCall(callSID,"completed")}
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
