import {baseUrl} from '../baseUrl';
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
  const url = confirmed
    ? `${baseUrl}/request/get_sales_requests/${salesID}/${
        monthly == 1 ? 0 : type
      }/${monthly == 1 ? 1 : 0}/${page}/${count}/${confirmed}`
    : `${baseUrl}/request/get_sales_requests/${salesID}/${
        monthly == 1 ? 0 : type
      }/${monthly == 1 ? 1 : 0}/${page}/${count}`;

  try {
    const response = await axios.get(url, {
      headers: {
        type: 'api',
        JWToken: token,
      },
    });
    console.log('GetRequests Api', url);

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetRequestsApi', error, error.response);
  }
};

export default GetRequests;
