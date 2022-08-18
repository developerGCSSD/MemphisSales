import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetSearchData = async (text, page, count, token) => {
  console.log(
    'GetSearchData',
    `${stagingUrl}/request/search/${text}/${page}/${count}`,
  );

  try {
    const response = await axios.get(
      `${stagingUrl}/request/search/${text}/${page}/${count}`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetSearchData', error, error.response);
  }
};

export default GetSearchData;
