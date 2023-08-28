import {baseUrl} from '../baseUrl';
import axios from 'axios';

const GetUnassignedRequests = async (staff_id, page, count, token) => {
  console.log(
    'GetUnassignedRequests',
    `${baseUrl}/request/get_unassigned_requests/${staff_id}/${page}/${count}`,
  );

  try {
    const response = await axios.get(
      `${baseUrl}/request/get_unassigned_requests/${staff_id}/${page}/${count}`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );
    console.log(
      'GetUnassignedRequests',
      response.data,
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetUnassignedRequests', error, error.response);
  }
};

export default GetUnassignedRequests;
