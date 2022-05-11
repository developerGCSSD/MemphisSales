import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const SendMessage = async (request_id, staff_id, data) => {
  try {
    const response = await axios.get(
      `${stagingUrl}/request/mails/sendFromSales/${request_id}/${staff_id}`,
      data,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('SendMessage', error.response);
  }
};

export default SendMessage;
