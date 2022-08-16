import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetOverdueTypes = async token => {
  console.log('GetOverdueTypes', `${stagingUrl}/request/list_overdue`);

  try {
    const response = await axios.get(`${stagingUrl}/request/list_overdue`, {
      headers: {
        type: 'api',
        JWToken: token,
      },
    });

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetOverdueTypes', error, error.response);
  }
};

export default GetOverdueTypes;
