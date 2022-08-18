import {baseUrl} from '../baseUrl';
import axios from 'axios';

const GetUserNotifications = (client_id, all, token) => {
  console.log(
    'GetUserNotifications',
    `${baseUrl}/request/get_staff_notifications/${client_id}/${all}`,
  );

  return axios.get(
    `${baseUrl}/request/get_staff_notifications/${client_id}/${all}`,
    {
      headers: {
        type: 'api',
        JWToken: token,
      },
    },
  );
};

export default GetUserNotifications;
