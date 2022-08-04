import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetSalesKPI = async (
  staff_id,
  manageAllCompaniesPermission,
  salesManagerReportsPermission,
  company,
  startDate,
  endDate,
  departmentID,
  filterStaffID,
  currency_id,
  token,
) => {
  const URL = `${stagingUrl}/request/kpis_report/${staff_id}/${manageAllCompaniesPermission}/${salesManagerReportsPermission}/Company:${company}/date_range:${startDate} - ${endDate}/department_id:${departmentID}/staff_id:${filterStaffID}/currency_id:${currency_id}`;

  console.log('GetSalesKPI', URL);

  try {
    const response = await axios.get(URL, {
      headers: {
        type: 'api',
        JWToken: token,
      },
    });

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetSalesKPI', error, error.response);
  }
};

export default GetSalesKPI;
