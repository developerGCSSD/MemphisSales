import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const MarkNotifyAsRead = async (notification_id, token) => {
  console.log(
    'MarkNotifyAsRead',
    `${stagingUrl}/request/mark_staff_notif_as_readed`,
  );
  try {
    const response = await axios.post(
      `${stagingUrl}/request/mark_staff_notif_as_readed`,
      {
        notification_id: notification_id,
      },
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
