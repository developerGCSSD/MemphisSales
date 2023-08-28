import {baseUrl} from '../baseUrl';
import axios from 'axios';

const GetRequestDetails = async (requestID, token) => {
  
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
    console.log(
      'GetRequestDetails',
      `${baseUrl}/api/requests_apis/get_request_details/${requestID}`,
    );
    console.log(
      'GetRequestDetails',
      response.data,
    );
  
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetRequestDetails', error, error.response);
  }
};

export default GetRequestDetails;
