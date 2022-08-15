import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetTemplateMessage = async (event_id, request_id, token) => {
  try {
    const response = await axios.get(
      `${stagingUrl}/request/sms_template_message/${event_id}/${request_id}`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );
    console.log(
      'GetTemplateMessage',
      `${stagingUrl}/request/sms_template_message/${event_id}/${request_id}`,
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetTemplateMessage', error, error.response);
  }
};

export default GetTemplateMessage;
