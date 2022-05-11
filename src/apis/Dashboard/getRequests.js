import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetRequests = async (salesID, company, type) => {
  try {
    const url =
      type == 8
        ? `${stagingUrl}/travel/requests/ws_get_sales_requests/${salesID}/${company}/0/1`
        : `${stagingUrl}/travel/requests/ws_get_sales_requests/${salesID}/${company}/${type}`;
    console.log(url);
    const response = await axios.get(url);

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetRequests', error, error.response);
  }
};

export default GetRequests;
