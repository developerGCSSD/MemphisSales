import React, { useState } from 'react';
import {
    Text,
    View,
    TouchableOpacity,
} from 'react-native';
import { COLORS } from '../../res/colors'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { TwilioPhone } from 'react-native-twilio-phone';
import styles from './styles'
const CallUI = ({ clientPhoneNumber, onEndCall }) => {

    const [isMuted, setMuted] = useState(false);
    const [isSpeakerOn, setSpeakerOn] = useState(false);


    const handleMutePress = () => {
        setMuted(!isMuted);
        isMuted ? TwilioPhone.activateAudio() : TwilioPhone.deactivateAudio();


    }

    const handleSpeakerPress = () => {
        setSpeakerOn(!isSpeakerOn);
        TwilioPhone.toggleSpeaker(!isSpeakerOn)
    }

    return (
        <>

            <View style={styles.callDetails}>
                <Text style={styles.phoneNumberText}>{clientPhoneNumber}</Text>
                <Text style={styles.callingText}>Calling...</Text>

            </View>

            <View style={styles.callOptions}>
                {/* <View style={{ ...styles.callOptionsItem, backgroundColor: isMuted ? COLORS.white : COLORS.grey1 }}>
                    <FontAwesome5 name={isMuted ? 'microphone-slash' : 'microphone'}
                        color={isMuted ? COLORS.black : COLORS.white}
                        onPress={handleMutePress}
                        size={30}
                    />
                </View> */}
                <View style={{ ...styles.callOptionsItem, backgroundColor: isSpeakerOn ? COLORS.white : COLORS.grey1 }}>
                    <FontAwesome5 name='volume-up'
                        color={isSpeakerOn ? COLORS.black : COLORS.white}
                        onPress={handleSpeakerPress}
                        size={30} />
                </View>
            </View>

            <View style={styles.onEndCallButtonContainer}>
                <TouchableOpacity
                    onPress={onEndCall}
                    style={styles.onEndCallButton}
                >
                    <FontAwesome5
                        name="phone"
                        color={COLORS.white}
                        size={25}
                    />
                </TouchableOpacity>
            </View>
        </>
    )
}

export default CallUI;