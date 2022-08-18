import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const SendMessage = async (request_id, staff_id, data, token) => {
  console.log(
    'SendMessage',
    `${stagingUrl}/request/mails/sendFromSales/${request_id}/${staff_id}`,
    data,
  );

  try {
    const response = await axios.post(
      `${stagingUrl}/request/mails/sendFromSales/${request_id}/${staff_id}`,
      data,
      {
        headers: {
          'Content-Type': 'application/json',
          JWToken: token,
        },
      },
    );

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('SendMessageAPI', error.response);
  }
};

export default SendMessage;
