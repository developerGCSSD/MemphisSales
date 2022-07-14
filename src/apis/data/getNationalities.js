import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetNationalities = async (token) => {
  try {
    const response = await axios.get(
      `${stagingUrl}/api/clients_apis/get_counries_list`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );
    console.log(
      'GetNationalities',
      `${stagingUrl}/api/clients_apis/get_counries_list`,
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetNationalities', error, error.response);
  }
};

export default GetNationalities;
