import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetRequests = async (
  salesID,
  type,
  monthly,
  page,
  count,
  confirmed,
  token,
) => {
  try {
    const url = confirmed
      ? `${stagingUrl}/request/get_sales_requests/${salesID}/${
          monthly == 1 ? 0 : type
        }/${monthly == 1 ? 1 : 0}/${page}/${count}/${confirmed}`
      : `${stagingUrl}/request/get_sales_requests/${salesID}/${
          monthly == 1 ? 0 : type
        }/${monthly == 1 ? 1 : 0}/${page}/${count}`;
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
