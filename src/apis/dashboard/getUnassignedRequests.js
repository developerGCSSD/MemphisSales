import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetUnassignedRequests = async (staff_id, page, count, token) => {
  console.log(
    'GetUnassignedRequests',
    `${stagingUrl}/request/get_unassigned_requests/${staff_id}/${page}/${count}`,
  );

  try {
    const response = await axios.get(
      `${stagingUrl}/request/get_unassigned_requests/${staff_id}/${page}/${count}`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetUnassignedRequests', error, error.response);
  }
};

export default GetUnassignedRequests;
