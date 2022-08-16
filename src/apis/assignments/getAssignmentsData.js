import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetAssignmentsData = async (requestID, token) => {
  console.log(
    'GetAssignmentsData',
    `${stagingUrl}/request/list_assignment_data/${requestID}`,
  );

  try {
    const response = await axios.get(
      `${stagingUrl}/request/list_assignment_data/${requestID}`,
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
