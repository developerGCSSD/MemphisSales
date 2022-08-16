import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetTemplates = async token => {
  console.log('GetTemplates', `${stagingUrl}/request/sms_templates`);

  try {
    const response = await axios.get(`${stagingUrl}/request/sms_templates`, {
      headers: {
        type: 'api',
        JWToken: token,
      },
    });

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetTemplates', error, error.response);
  }
};

export default GetTemplates;
