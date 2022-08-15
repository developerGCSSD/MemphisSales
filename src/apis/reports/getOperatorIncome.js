import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetOperatorIncome = async (
  staff_id,
  manageAllCompaniesPermission,
  startDate,
  endDate,
  departmentIDs,
  token,
) => {
  let URL = `${stagingUrl}/request/operator_income/${staff_id}/${manageAllCompaniesPermission}/date_range:${startDate} - ${endDate}/department_id:`;

  if (departmentIDs.length == 0) {
    URL += '0';
  } else {
    departmentIDs.map((item, index) => {
      if (departmentIDs.length - 1 != index) {
        URL += item;
        URL += ',';
      } else URL += item;
    });
  }

  console.log('GetOperatorIncome', URL);

  try {
    const response = await axios.get(URL, {
      headers: {
        type: 'api',
        JWToken: token,
      },
    });

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetOperatorIncome', error, error.response);
  }
};

export default GetOperatorIncome;
