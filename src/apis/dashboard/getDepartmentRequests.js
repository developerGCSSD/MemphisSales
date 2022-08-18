import {baseUrl} from '../baseUrl';
import axios from 'axios';

const GetDepartmentRequests = async (
  manager_id,
  status,
  page_no,
  count,
  token,
) => {
  console.log(
    'GetDepartmentRequests',
    `${baseUrl}/request/get_manager_requests/${manager_id}/${status}/${page_no}/${count}`,
  );

  try {
    const response = await axios.get(
      `${baseUrl}/request/get_manager_requests/${manager_id}/${status}/${page_no}/${count}`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetDepartmentRequests', error, error.response);
  }
};

export default GetDepartmentRequests;
