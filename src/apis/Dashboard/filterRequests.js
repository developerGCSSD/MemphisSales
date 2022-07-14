import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const FilterRequests = async (
  staffID,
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
  token,
) => {
  try {
    const response = await axios.get(
      `${stagingUrl}/request/get_sales_requests/${staffID}/${SubmittedOnDay}/${SubmittedOnMonth}/${SubmittedOnYear}/${department_id}/${country_id}/${StartOnDay}/${StartOnMonth}/${StartOnYear}/${source_id}/${sub_source_id}/${request_type_id}/${overdue_key}/${confirmed}`,
      {
        headers: {
          type: 'api',
          JWToken: token,
        },
      },
    );
    console.log(
      'FilterRequests',
      `${stagingUrl}/request/get_sales_requests/${staffID}/${SubmittedOnDay}/${SubmittedOnMonth}/${SubmittedOnYear}/${department_id}/${country_id}/${StartOnDay}/${StartOnMonth}/${StartOnYear}/${source_id}/${sub_source_id}/${request_type_id}/${overdue_key}/${confirmed}`,
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('FilterRequests', error, error.response);
  }
};

export default FilterRequests;
