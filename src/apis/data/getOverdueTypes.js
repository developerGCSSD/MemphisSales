import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetOverdueTypes = async (token) => {
  try {
    const response = await axios.get(
      `${stagingUrl}/request/list_overdue`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );
    console.log(
      'GetOverdueTypes',
      `${stagingUrl}/request/list_overdue`,
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetOverdueTypes', error, error.response);
  }
};

export default GetOverdueTypes;
