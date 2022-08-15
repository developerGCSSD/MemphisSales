import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetTemplates = async token => {
  try {
    const response = await axios.get(`${stagingUrl}/request/sms_templates`, {
      headers: {
        type: 'api',
        JWToken: token,
      },
    });
    console.log('GetTemplates', `${stagingUrl}/request/sms_templates`);
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetTemplates', error, error.response);
  }
};

export default GetTemplates;
