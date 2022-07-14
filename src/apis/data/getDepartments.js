import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetDepartments = async (token) => {
  try {
    const response = await axios.get(
      `${stagingUrl}/request/list_departments`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );
    console.log(
      'GetDepartments',
      `${stagingUrl}/request/list_departments`,
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetDepartments', error, error.response);
  }
};

export default GetDepartments;
