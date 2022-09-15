import {baseUrl} from '../baseUrl';
import axios from 'axios';

const FilterRequests = async (
  staffID,
  statusID,
  monthly,
  page,
  count,
  SubmittedOnDay,
  SubmittedOnMonth,
  SubmittedOnYear,
  department_id,
  country_id,
  StartOnDay,
  StartOnMonth,
  StartOnYear,
  source_id,
  sub_source_id,
  request_type_id,
  overdue_key,
  confirmed,
  all,
  token,
) => {
  const URL = confirmed
    ? `${baseUrl}/request/get_sales_requests/${staffID}/${statusID}/${monthly}/${page}/${count}/${confirmed}/SubmittedOnDay:${SubmittedOnDay}/SubmittedOnMonth:${SubmittedOnMonth}/SubmittedOnYear:${SubmittedOnYear}/department_id:${department_id}/country_id:${country_id}/StartOnDay:${StartOnDay}/StartOnMonth:${StartOnMonth}/StartOnYear:${StartOnYear}/source_id:${source_id}/sub_source_id:${sub_source_id}/request_type_id:${request_type_id}/overdue_key:${overdue_key}`
    : `${baseUrl}/request/get_sales_requests/${staffID}/${statusID}/${monthly}/${page}/${count}/SubmittedOnDay:${SubmittedOnDay}/SubmittedOnMonth:${SubmittedOnMonth}/SubmittedOnYear:${SubmittedOnYear}/department_id:${department_id}/country_id:${country_id}/StartOnDay:${StartOnDay}/StartOnMonth:${StartOnMonth}/StartOnYear:${StartOnYear}/source_id:${source_id}/sub_source_id:${sub_source_id}/request_type_id:${request_type_id}/overdue_key:${overdue_key}/getRequests:${
        all == 1 ? 'manager' : 'inbox'
      }`;

  console.log('FilterRequests', URL);

  try {
    const response = await axios.get(URL, {
      headers: {
        type: 'api',
        JWToken: token,
      },
    });

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('FilterRequests', error, error.response);
  }
};

export default FilterRequests;
