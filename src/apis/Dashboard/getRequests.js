import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetRequests = async (salesID, company, type, token) => {
  try {
    const url =
      type == 30
        ? `${stagingUrl}/request/get_sales_requests/${salesID}/${company}/0/1`
        : `${stagingUrl}/request/get_sales_requests/${salesID}/${company}/${type}`;
    console.log('GetRequests', url);
    const response = await axios.get(url, {
      headers: {
        type: 'api',
        JWToken: token,
      },
    });

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetRequestsApi', error, error.response);
  }
};

export default GetRequests;
