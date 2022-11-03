import {baseUrl} from '../baseUrl';
import axios from 'axios';

const GetRequestDetails = async (requestID, token) => {
  console.log(
    'GetRequestMessages',
    `${baseUrl}/api/requests_apis/get_request_details/${requestID}`,
  );

  try {
    const response = await axios.get(
      `${baseUrl}/api/requests_apis/get_request_details/${requestID}`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetRequestDetails', error, error.response);
  }
};

export default GetRequestDetails;
