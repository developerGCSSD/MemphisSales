import {baseUrl} from '../baseUrl';
import axios from 'axios';

const GetRequestMessages = async (requestID, token) => {
  console.log(
    'GetRequestMessages',
    `${baseUrl}/request/get_request_data/${requestID}`,
  );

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

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetRequestMessages', error, error.response);
  }
};

export default GetRequestMessages;
