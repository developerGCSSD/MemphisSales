import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetRequests = async (salesID, company, type) => {
  try {
    const response = await axios.get(
      `${stagingUrl}/travel/requests/ws_get_sales_requests/${salesID}/${company}/${type}`,
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetRequests', error, error.response);
  }
};

export default GetRequests;
