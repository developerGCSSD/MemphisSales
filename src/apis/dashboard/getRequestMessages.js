import { Alert } from 'react-native';
import {baseUrl} from '../baseUrl';
import axios from 'axios';

const GetRequestMessages = async (requestID, token) => {
 
  try {
    const response = await axios.get(
      `${baseUrl}/request/get_request_data/${requestID}`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );
    console.log('GetRequestMessages',`${baseUrl}/request/get_request_data/${requestID}`);
    // console.log('GetRequestMessages response',response.data);
    
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetRequestMessages', error, error.response);
  }
};

export default GetRequestMessages;
