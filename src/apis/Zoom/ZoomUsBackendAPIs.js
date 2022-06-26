import axios from 'axios';
function generatePassword(length) {
    let result = '';
    const characters =
        'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}

export async function setZoomSession() {

    let data = {
        meeting_id: '',
        meeting_password: generatePassword(8)
    }
}


export async function getZoomSessionDetails() {



}


export async function generateJWT() {


}