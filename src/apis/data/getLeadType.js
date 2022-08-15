import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetLeadTypes = async (token) => {
  try {
    const response = await axios.get(
      `${stagingUrl}/request/list_lead_types`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );
    console.log(
      'GetLeadType',
      `${stagingUrl}/request/list_lead_types`,
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetLeadType', error, error.response);
  }
};

export default GetLeadTypes;
