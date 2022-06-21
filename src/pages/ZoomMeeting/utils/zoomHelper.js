import { getZoomSessionDetails } from '../Redux/APIs/Patient/ZoomUsBackendAPIs'
import {
    checkMultiple,
    requestMultiple,
    PERMISSIONS,
    RESULTS,
    openSettings
} from 'react-native-permissions';
import { Platform, Alert } from 'react-native'
import { sign } from "react-native-pure-jwt";

const askForZoomPermissions = () => new Promise((resolve, reject) => {


    const platformPermissions = {
        ios: [
            PERMISSIONS.IOS.CAMERA,
            PERMISSIONS.IOS.MICROPHONE,
            //PERMISSIONS.IOS.PHOTO_LIBRARY,
        ],
        android: [
            PERMISSIONS.ANDROID.CAMERA,
            PERMISSIONS.ANDROID.RECORD_AUDIO,
            //PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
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

export const joinMeeting = () => new Promise(async (resolve, reject) => {

    const isGranted = await askForZoomPermissions();
    if (isGranted)
        resolve(true)


    else {

        Alert.alert('Permissions', 'Please Allow Camera and Microphone Permissions', [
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
    }




})



export async function generateJwt(
    sessionName,
    sessionPassword,
    roleType
) {
    // Ignoring because it hates on this for some reason.
    // @ts-ignore
    try {
        const token = await sign(
            {
                app_key: 'RftHBby9f1qdvnaXGV6g5Kt3ZqKZ8mOmYUHn',
                version: 1,
                iat: new Date().getTime(),
                exp: new Date(Date.now() + 23 * 3600 * 1000).getTime(),
                tpc: sessionName,
                pwd: parseInt(sessionPassword, 10),
                role_type: parseInt(roleType, 10),
            },
            'gNJhaL1De6mdk1Zdz53dbWJVlueZgBS2lcQe',
            {
                alg: 'HS256',
            }
        );
        return token;
    } catch (e) {
        console.log(e);
        return '';
    }
}