import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetSources = async token => {
  console.log('GetSources', `${stagingUrl}/request/list_sources/0`);

  try {
    const response = await axios.get(`${stagingUrl}/request/list_sources/0`, {
      headers: {
        type: 'api',
        JWToken: token,
      },
    });

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetSources', error, error.response);
  }
};

export default GetSources;
