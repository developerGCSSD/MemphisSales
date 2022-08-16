import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetTemplateMessage = async (event_id, request_id, token) => {
  console.log(
    'GetTemplateMessage',
    `${stagingUrl}/request/sms_template_message/${event_id}/${request_id}`,
  );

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

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetTemplateMessage', error, error.response);
  }
};

export default GetTemplateMessage;
