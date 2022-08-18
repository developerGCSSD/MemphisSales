import {baseUrl} from '../baseUrl';
import axios from 'axios';

const GetConfirmedFiles = async (sales_id, company_id, token) => {
  console.log(
    'GetConfirmedFiles',
    `${baseUrl}/request/get_confirmed_files/${sales_id}/${company_id}`,
  );

  try {
    const response = await axios.get(
      `${baseUrl}/request/get_confirmed_files/${sales_id}/${company_id}`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetConfirmedFiles', error, error.response);
  }
};

export default GetConfirmedFiles;
