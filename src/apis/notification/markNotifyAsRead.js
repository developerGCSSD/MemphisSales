import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const MarkNotifyAsRead = async (data, token) => {
  console.log(
    'MarkNotifyAsRead',
    `${stagingUrl}/request/mark_staff_notif_as_readed`,
    data,
  );

  try {
    const response = await axios.post(
      `${stagingUrl}/request/mark_staff_notif_as_readed`,
      data,
      {
        headers: {
          'Content-Type': 'application/json',
          type: 'api',
          JWToken: token,
        },
      },
    );
    
    return response.data;
  } catch (error) {
    if (__DEV__)
      console.error('MARK NOTIFY AS READ API', error, error.response);
  }
};

export default MarkNotifyAsRead;
