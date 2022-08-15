import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GeneratePaymentLink = async (requestID, token) => {
  try {
    const response = await axios.get(
      `${stagingUrl}/request/get_payment_link/${requestID}`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );
    console.log(
      'GeneratePaymentLink',
      `${stagingUrl}/request/get_payment_link/${requestID}`,
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GeneratePaymentLink', error, error.response);
  }
};

export default GeneratePaymentLink;
