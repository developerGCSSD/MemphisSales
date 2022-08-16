import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetNationalities = async token => {
  console.log(
    'GetNationalities',
    `${stagingUrl}/api/clients_apis/get_counries_list`,
  );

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

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetNationalities', error, error.response);
  }
};

export default GetNationalities;
