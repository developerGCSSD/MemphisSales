import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetRequestMessages = async requestID => {
  try {
    const response = await axios.get(
      `${stagingUrl}/request/get_request_data/${requestID}`,
    );
    console.log(
      'GetRequestMessages',
      `${stagingUrl}/request/get_request_data/${requestID}`,
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetRequestMessages', error, error.response);
  }
};

export default GetRequestMessages;
