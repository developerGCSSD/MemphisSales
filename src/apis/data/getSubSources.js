import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetSubSources = async token => {
  console.log('GetSubSources', `${stagingUrl}/request/list_sources/1`);

  try {
    const response = await axios.get(`${stagingUrl}/request/list_sources/1`, {
      headers: {
        type: 'api',
        JWToken: token,
      },
    });

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetSubSources', error, error.response);
  }
};

export default GetSubSources;
