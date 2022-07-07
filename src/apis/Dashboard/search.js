import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetSearchData = async (text, token) => {
  try {
    const response = await axios.get(`${stagingUrl}//request/search/${text}`, {
      headers: {
        type: 'api',
        JWToken: token,
      },
    });

    console.log('GetSearchData', `${stagingUrl}//request/search/${text}`);

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetSearchData', error, error.response);
  }
};

export default GetSearchData;
