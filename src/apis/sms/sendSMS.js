import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const SendSMS = async (request_id, data, token) => {
  console.log('SendSMS', `${stagingUrl}/request/send_sms/${request_id}`, data);
  
  try {
    const response = await axios.post(
      `${stagingUrl}/request/send_sms/${request_id}`,
      data,
      {
        headers: {
          'Content-Type': 'application/json',
          type: 'api',
          JWToken: token,
        },
      },
    );

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('SendSMS', error, error.response);
  }
};

export default SendSMS;
