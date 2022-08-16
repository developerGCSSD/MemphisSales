import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetLeadTypes = async token => {
  console.log('GetLeadType', `${stagingUrl}/request/list_lead_types`);

  try {
    const response = await axios.get(`${stagingUrl}/request/list_lead_types`, {
      headers: {
        type: 'api',
        JWToken: token,
      },
    });

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetLeadType', error, error.response);
  }
};

export default GetLeadTypes;
