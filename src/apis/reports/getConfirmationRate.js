import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetConfirmationRate = async (
  staff_id,
  manageAllCompaniesPermission,
  company,
  startDate,
  endDate,
  departmentIDs,
  token,
) => {
  let URL = `${stagingUrl}/request/confirmation_rate_report/${staff_id}/${manageAllCompaniesPermission}/date_range:${startDate} - ${endDate}/department_id:`;

  if (departmentIDs.length == 0) {
    URL += `0/Company:${company}`;
  } else {
    departmentIDs.map((item, index) => {
      if (departmentIDs.length - 1 != index) {
        URL += item;
        URL += ',';
      } else URL += item;
    });
    URL += `/Company:${company}`;
  }
  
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
