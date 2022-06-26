import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetConfirmedFiles = async (sales_id, company_id, token) => {
  try {
    const response = await axios.get(
      `${stagingUrl}/request/get_confirmed_files/${sales_id}/${company_id}`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );
    console.log(
      'GetConfirmedFiles',
      `${stagingUrl}/request/get_confirmed_files/${sales_id}/${company_id}`,
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetConfirmedFiles', error, error.response);
  }
};

export default GetConfirmedFiles;
