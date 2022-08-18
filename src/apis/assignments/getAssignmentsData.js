import {baseUrl} from '../baseUrl';
import axios from 'axios';

const GetAssignmentsData = async (requestID, token) => {
  console.log(
    'GetAssignmentsData',
    `${baseUrl}/request/list_assignment_data/${requestID}`,
  );

  try {
    const response = await axios.get(
      `${baseUrl}/request/list_assignment_data/${requestID}`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetAssignmentsData', error, error.response);
  }
};

export default GetAssignmentsData;
