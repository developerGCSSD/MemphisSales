import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetStatuses = async token => {
  try {
    const response = await axios.get(`${stagingUrl}/request/list_statues`, {
      headers: {
        type: 'api',
        JWToken: token,
      },
    });
    console.log('GetStatuses', `${stagingUrl}/request/list_statues`);
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetStatuses', error, error.response);
  }
};

export default GetStatuses;
