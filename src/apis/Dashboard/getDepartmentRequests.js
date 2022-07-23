import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetDepartmentRequests = async (
  manager_id,
  company_id,
  status,
  page_no,
  count,
  token,
) => {
  try {
    const response = await axios.get(
      `${stagingUrl}/request/get_manager_requests/${manager_id}/${company_id}/${status}/${page_no}/${count}`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );
    console.log(
      'GetDepartmentRequests',
      `${stagingUrl}/request/get_manager_requests/${manager_id}/${company_id}/${status}/${page_no}/${count}`,
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetDepartmentRequests', error, error.response);
  }
};

export default GetDepartmentRequests;
