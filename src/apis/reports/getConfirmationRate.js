import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetConfirmationRate = async (
  staff_id,
  manageAllCompaniesPermission,
  company,
  startDate,
  endDate,
  departmentID,
  token,
) => {
  const URL = `${stagingUrl}/request/confirmation_rate_report/${staff_id}/${manageAllCompaniesPermission}/date_range:${startDate} - ${endDate}/department_id:${departmentID}/Company:${company}`;

  console.log('GetConfirmationRate', URL);

  try {
    const response = await axios.get(URL, {
      headers: {
        type: 'api',
        JWToken: token,
      },
    });

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetConfirmationRate', error, error.response);
  }
};

export default GetConfirmationRate;
