import {
    checkMultiple,
    requestMultiple,
    PERMISSIONS,
    RESULTS,
    openSettings
} from 'react-native-permissions';
import { Platform, Alert } from 'react-native'
import RNCallKeep from 'react-native-callkeep';
import {
    RNTwilioPhone,
} from 'react-native-twilio-phone';

const askForPermissions = () => new Promise((resolve, reject) => {


    const platformPermissions = {
        ios: [
            PERMISSIONS.IOS.MICROPHONE,
        ],
        android: [
            PERMISSIONS.ANDROID.CALL_PHONE,
            PERMISSIONS.ANDROID.RECORD_AUDIO,
        ],
    };

    const permissions = platformPermissions[Platform.OS];
    let blockedAny = false;
    let notGranted = [];

    checkMultiple(permissions).then((statuses) => {
        permissions.map((p) => {
            const status = statuses[p];
            if (status === RESULTS.BLOCKED) {
                blockedAny = true;
            } else if (status !== RESULTS.GRANTED) {
                notGranted.push(p);
            }
        });
        if (notGranted.length) {
            requestMultiple(notGranted).then((response) => {

                permissions.map((p) => {
                    const status = response[p];
                    if (status === RESULTS.BLOCKED || status === RESULTS.DENIED) {
                        blockedAny = true;
                    }
                });

                if (blockedAny)
                    resolve(false);


                else
                    resolve(true);


            });
        }

        else {
            if (blockedAny)
                resolve(false);


            else
                resolve(true);
        }


    }
    );


})

const fetchAccessToken = async (identity) => {

    const response = await fetch(`https://shell-cooperative-somersault.glitch.me/accessToken?identity=${identity}`);
    const accessToken = await response.text();

    return accessToken;
}

const initializingCallKeep = async (identity) => {

    const callKeepOptions = {
        ios: {
            appName: 'Memphis Sales',
            supportsVideo: false,
        },
        android: {
            alertTitle: 'Permissions required',
            alertDescription: 'This application needs to access your phone accounts',
            cancelButton: 'Cancel',
            okButton: 'OK',
            additionalPermissions: [],
            // Required to get audio in background when using Android 11
            foregroundService: {
                channelId: 'com.memphissales',
                channelName: 'Foreground service for my app',
                notificationTitle: 'My app is running on background',
            },
        },
    };


    RNTwilioPhone.initializeCallKeep(callKeepOptions, fetchAccessToken.bind(this, identity));





}

const canAccessNativeUI = async () => {

    try {
        const hasPhoneAccount = await RNCallKeep.checkPhoneAccountEnabled()

        return Platform.OS === 'android' ? hasPhoneAccount : false
    }

    catch (e) {
        console.log(e)
        return false
    }
}

const initializeTwilio = (identity) => new Promise(async (resolve, reject) => {

    const isGranted = await askForPermissions();
    if (isGranted) {
        await initializingCallKeep(identity);
        const hasPhoneAccount = await canAccessNativeUI()
        if (!hasPhoneAccount && Platform.OS === 'android')
            reject(false)
        else
            resolve(hasPhoneAccount)

    }
    else {
        const alertMessage = Platform.OS === 'ios' ? 'Please Allow Microphone Permission' : 'Please Allow Microphone and Phone call Permission';
        Alert.alert('Permissions', alertMessage, [
            {
                text: 'Cancel',
                onPress: () => { },
                style: 'cancel'
            },
            {
                text: 'Ok',
                onPress: () => {

                    openSettings()

                }

            }
        ]);
        reject(false)
    }




})


export default initializeTwilio