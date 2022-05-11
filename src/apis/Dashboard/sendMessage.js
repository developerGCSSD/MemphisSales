import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const SendMessage = async (request_id, staff_id, data) => {
  try {
    const response = await axios.post(
      `${stagingUrl}/request/mails/sendFromSales/${request_id}/${staff_id}`,
      data,
      {
        headers: {
          'Content-Type': 'application/json',
          JWToken:
            'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiIraEk0VlZwWFNEMTRMMkYzcCtuZmJyQWV4NjM0M3B3TWZBWVJXMDVOYWhjPSIsImlzcyI6InRlc3RkYi50YW5ncmFtZXJwLmNvbSIsImlhdCI6MTY1MjI4MzYzNywiZXhwIjoxNjU0ODc1NjQ3LCJkYXRhIjp7IlN0YWZmIjp7ImlkIjoiMjU5MyIsIm5hbWUiOiJBcHBVc2VyIiwiZG9iIjpudWxsLCJwZXJzb25hbF9waG9uZSI6IiIsIm90aGVyX3Bob25lX251bWJlcnMiOm51bGwsIndvcmtfcGhvbmVfZXh0IjoiIiwid29ya19tYWlsIjoieWFzbWluZS5hbGFhNTlAZ21haWwuY29tIiwic3lzdGVtX21haWwiOiIiLCJwZXJzb25hbF9tYWlsIjoiIiwiYWRkcmVzcyI6IiIsImVtcGxveW1lbnRfZGF0ZSI6bnVsbCwibGFzdF9sb2dpbiI6bnVsbCwiY3JlYXRlZCI6IjIwMjItMDMtMTAgMTA6Mzg6MTQiLCJtb2RpZmllZCI6IjIwMjItMDMtMjQgMTE6MjI6NDkiLCJ1c2VybmFtZSI6IkFwcFVzZXIiLCJwYXNzd29yZCI6IjVjYmIyODkyZWJkYjRiNjAxMDVkNzViZTM4YjA2YjVhNjI1YjhjMDEiLCJicmFuY2hfaWQiOiIxIiwiYWN0aXZlIjp0cnVlLCJpc192aXNpYmxlIjp0cnVlLCJvbmxpbmUiOm51bGwsImFzc2lnbmVkX3JlcXVlc3RzIjpudWxsLCJtYW5hZ2VyX2lkIjpudWxsLCJ0aW1lX3NoZWV0X2lkIjpudWxsLCJzaGVldF9pZCI6bnVsbCwidG9rZW5fYWN0aXZlIjpudWxsLCJ3c190b2tlbiI6bnVsbCwibGFzdF9wYXNzd29yZF9jaGFuZ2VkIjoiMjAyMi0wMy0yNCAxMDo1MjoxOCIsImNvbXBhbnlfaWQiOiIxIiwiZm9yY2VfcGFzc3dvcmRfY2hhbmdlIjpmYWxzZSwicHVzaF9idWxsZXRfdG9rZW4iOm51bGwsImlzX2FjY2Vzc2libGUiOnRydWUsImFsbG93X2lwcyI6bnVsbCwibm90aWZpY2F0aW9uX3Rva2VuIjpudWxsLCJhbGxvd19vdGhlcl9jb21wYW55X2RlcGFydG1lbnRzIjpmYWxzZSwiZXhjbHVkZV9jb21wYW5pZXNfaWRzIjoiIn19fQ.-6OrSZSUuQv5LuZaquTv5QhT_SwHqizU1cuAQ5s3JSc',
        },
      },
    );
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('SendMessage', error.response);
  }
};

export default SendMessage;
