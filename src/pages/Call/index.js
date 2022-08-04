import React, { useEffect, useState } from 'react';
import {
    Text,
    Platform,
    SafeAreaView
} from 'react-native';
import RNCallKeep from 'react-native-callkeep';
import {
    EventType,
    RNTwilioPhone,
    twilioPhoneEmitter,
    TwilioPhone
} from 'react-native-twilio-phone';
import LoadingView from '../../components/LoadingView';
import { COLORS } from '../../res/colors'
import CallUI from './callUI'
import styles from './styles'
export default function Call({ navigation, route: { params } }) {

    const [hasNativeUI] = useState(params.hasPhoneAccount);
    const [callStarted, setCallStarted] = useState(false);
    const [callSid, setCallSid] = useState('')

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
            setCallStarted(false)
        }

    }

    const onEndCall = () => {
        TwilioPhone.endCall(callSid);
        TwilioPhone.disconnectCall(callSid);
        RNCallKeep.endAllCalls();
        navigation.goBack();
    }



    useEffect(() => {

        startCall();
    }, [])


    useEffect(() => {

        RNCallKeep.addEventListener('endCall', ({ callUUID }) => {

            console.log('EventType.CallEnded', callUUID)
            onEndCall();
        });
        const subscriptions = [

            twilioPhoneEmitter.addListener(EventType.CallConnected, ({ callSid }) => {
                console.log('EventType.CallConnected,', callSid)
                setCallSid(callSid)
            }),
            twilioPhoneEmitter.addListener(EventType.CallDisconnected, () => {
                console.log('EventType.CallDisconnected')
                onEndCall();
            }),
            twilioPhoneEmitter.addListener(
                EventType.CallDisconnectedError,
                (data) => {
                    console.log('EventType.CallDisconnectedError', data);
                    onEndCall();
                }
            ),
        ];

        return () => {
            subscriptions.map((subscription) => {
                subscription.remove();
            });

            RNCallKeep.removeEventListener('endCall');

        };
    }, []);



    return (
        <SafeAreaView style={styles.container}>
            {
                !callStarted ?
                    <LoadingView color={COLORS.white} />
                    : !hasNativeUI ?
                        <CallUI clientPhoneNumber={params.clientPhoneNumber} onEndCall={onEndCall} />
                        : null
            }
        </SafeAreaView>
    )


}