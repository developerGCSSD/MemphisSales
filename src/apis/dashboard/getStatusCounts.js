import {baseUrl} from '../baseUrl';
import axios from 'axios';

const GetStatusCount = async (staffID, token) => {
  return await axios.get(
    `${baseUrl}/request/get_staff_notification_count/${staffID}`,
    {
      headers: {
        type: 'api',
        JWToken: token,
      },
    },
  );
};

export default GetStatusCount;
