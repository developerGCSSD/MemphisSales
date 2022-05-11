import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetRequestMessages = async requestID => {
  console.log(requestID)
  try {
    const response = await axios.get(
      `${stagingUrl}/travel/requests/ws_get_request_data/${requestID}`,
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetRequestMessages', error, error.response);
  }
};

export default GetRequestMessages;
