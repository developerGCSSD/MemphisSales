import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetStaff = async (staffID, companyID, token) => {
  try {
    const response = await axios.get(
      `${stagingUrl}/request/list_staff/${staffID}/${companyID}`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );
    console.log(
      'GetStaff',
      `${stagingUrl}/request/list_staff/${staffID}/${companyID}`,
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetStaff', error, error.response);
  }
};

export default GetStaff;
