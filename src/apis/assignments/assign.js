import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const Assign = async (
  manager_id,
  staff_id,
  delegated_to,
  departemt_id,
  branch_id,
  request_id,
  token,
) => {
  try {
    console.log(
      'Assign',
      `${stagingUrl}/request/assign_request/${manager_id}/${staff_id}/${delegated_to}/${departemt_id}/${branch_id}/${request_id}`,
    );
    const response = await axios.post(
      `${stagingUrl}/request/assign_request`,
      {
        manager_id: manager_id,
        staff_id: staff_id,
        delegated_to: delegated_to,
        department_id: departemt_id,
        branch_id: branch_id,
        request_id: request_id,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          type: 'api',
          JWToken: token,
        },
      },
    );

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('Assign', error, error.response);
  }
};

export default Assign;
