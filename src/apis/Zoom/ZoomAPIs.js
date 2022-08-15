import axios from 'axios';
import ZoomUs from 'react-native-zoom-us';
import oauth from 'axios-oauth-client'
import KJUR from 'jsrsasign'
import {
    checkMultiple,
    requestMultiple,
    PERMISSIONS,
    RESULTS,
    openSettings
} from 'react-native-permissions';
import { Platform, Alert } from 'react-native'
import { stagingUrl } from '../baseUrl';
import { ZOOM_SDK_KEY, ZOOM_SDK_SECRET, ZOOM_OAUTH_ACCOUNT_ID, ZOOM_OAUTH_CLIENT_ID, ZOOM_OAUTH_CLIENT_SECRET } from "@env"

async function generateSDKToken() {

    const iat = Math.round((new Date().getTime() - 30000) / 1000)
    const exp = iat + 86400
    const oHeader = { alg: 'HS256', typ: 'JWT' }

    const oPayload = {
        sdkKey: ZOOM_SDK_KEY,
        iat: iat,
        exp: exp,
        appKey: ZOOM_SDK_KEY,
        tokenExp: iat + 86400,
        role: 1
    }

    const sHeader = JSON.stringify(oHeader)
    const sPayload = JSON.stringify(oPayload)
    const sdkJWT = await KJUR.jws.JWS.sign('HS256', sHeader, sPayload, ZOOM_SDK_SECRET)
    return sdkJWT
}

async function generateOAuthToken() {

    const getClientCredentials = oauth.client(axios.create(), {
        url: `https://zoom.us/oauth/token`,
        grant_type: 'account_credentials',
        account_id: ZOOM_OAUTH_ACCOUNT_ID,
        client_id: ZOOM_OAUTH_CLIENT_ID,
        client_secret: ZOOM_OAUTH_CLIENT_SECRET,
    });

    const authResponse = await getClientCredentials();
    console.log('authResponse.access_token',authResponse.access_token)
    return authResponse.access_token

}


async function generateZoomAccessToken() {

    const response = await axios.get('https://api.zoom.us/v2/users/me/token?type=zak',
        {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${await generateOAuthToken()}`,
            },
        },
    );
    return response.data.token;


}

export async function initializeZoom() {

    try {

        await ZoomUs.initialize({
            jwtToken: await generateSDKToken(),
        })

    } catch (error) {
        console.log('initializeZoom Error: ', error)
    }
}




async function createNewMeeting() {

    const response = await axios.post('https://api.zoom.us/v2/users/me/meetings', {},
        {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${await generateOAuthToken()}`,
            },
        },
    );
    return response.data;

}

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


export async function startZoomMeeting(userName, email) {

    const isGranted = await askForZoomPermissions();
    if (isGranted) {

        const { id, password, join_url } = await createNewMeeting();
        await ZoomUs.startMeeting({
            userName: userName ?? 'Memphis Sales Rep.',
            meetingNumber: id,
            password,
            userId: email ?? 'user@memphis.com',
            userType: 2,
            zoomAccessToken: await generateZoomAccessToken(),
        })

        return join_url
    }

    else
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


export async function sendZoomMeetingInvitation(requestId, joinUrl, token) {

    const data = {
        token: requestId,
        link: joinUrl,
    }
    const response = await axios.post(`${stagingUrl}/travel_api/save_request_zoom_link`, data,
        {
            headers: {
                'Content-Type': 'application/json',
                JWToken: token,
                type: 'api',
            },
        },
    );

    return response.data;

}