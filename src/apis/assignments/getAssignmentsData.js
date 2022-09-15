import {baseUrl} from '../baseUrl';
import axios from 'axios';

const GetAssignmentsData = async (departmentID, token) => {
  console.log(
    'GetAssignmentsData',
    `${baseUrl}/request/list_assignment_data/${departmentID}`,
  );

  try {
    const response = await axios.get(
      `${baseUrl}/request/list_assignment_data/${departmentID}`,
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
