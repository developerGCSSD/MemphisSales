import {baseUrl} from '../baseUrl';
import axios from 'axios';

const GetDepartments = async (userID, token) => {
  console.log(
    'GetDepartments',
    `${baseUrl}/request/list_departments/${userID}`,
  );

  try {
    const response = await axios.get(
      `${baseUrl}/request/list_departments/${userID}`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetDepartments', error, error.response);
  }
};

export default GetDepartments;
