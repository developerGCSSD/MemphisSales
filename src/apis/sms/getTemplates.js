import {baseUrl} from '../baseUrl';
import axios from 'axios';

const GetTemplates = async token => {
  console.log('GetTemplates', `${baseUrl}/request/sms_templates`);

  try {
    const response = await axios.get(`${baseUrl}/request/sms_templates`, {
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
