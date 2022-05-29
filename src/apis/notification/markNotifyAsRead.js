import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const MarkNotifyAsRead = async notification_id => {
  console.log(
    'MarkNotifyAsRead',
    `${stagingUrl}/request/mark_staff_notif_as_readed/${notification_id}`,
  );
  try {
    const response = await axios.get(
      `${stagingUrl}/request/mark_staff_notif_as_readed/${notification_id}/`,
    );
    return response.data;
  } catch (error) {
    if (__DEV__)
      console.error('MARK NOTIFY AS READ API', error, error.response);
  }
};

export default MarkNotifyAsRead;
