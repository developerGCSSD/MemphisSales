import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const GetRequests = async (salesID, company, type) => {
  try {
    const url =
      type == 8
        ? `${stagingUrl}/request/get_sales_requests/${salesID}/${company}/0/1`
        : `${stagingUrl}/request/get_sales_requests/${salesID}/${company}/${type}`;
    console.log('GetRequests', url);
    const response = await axios.get(url, {
      headers: {
        type: 'api',
        JWToken:
          'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJmTlYzNEQzSUlwTE9VNFdaTGltSE9IQTc5eVJLMFRLazFxcWZJVjNTWk9VPSIsImlzcyI6InRlc3RkYi50YW5ncmFtZXJwLmNvbSIsImlhdCI6MTY1MjcwNDIyNiwiZXhwIjoxNjU1Mjk2MjM2LCJkYXRhIjp7IlN0YWZmIjp7ImlkIjoiMSIsIm5hbWUiOiJBeW1hbiBCZWRhaXIiLCJkb2IiOiIxOTg3LTAzLTExIiwicGVyc29uYWxfcGhvbmUiOiIwMTAxNTA4MDc2Iiwib3RoZXJfcGhvbmVfbnVtYmVycyI6IiIsIndvcmtfcGhvbmVfZXh0IjoiMzMzIFwvIDc3NyIsIndvcmtfbWFpbCI6ImF5bWFuQG1lbXBoaXN0b3Vycy5jb20iLCJzeXN0ZW1fbWFpbCI6Im10ZUBtZW1waGlzdG91cnMuY29tIiwicGVyc29uYWxfbWFpbCI6ImF5bWFuQG1lbXBoaXN0b3Vycy5jb20iLCJhZGRyZXNzIjoiQTEsIE5ldyBBd2thZiBCdWlsZGluZ3MsIEhhZGF5ZWsgRWwgS29iYSwgQ2Fpcm8sIEVneXB0IiwiZW1wbG95bWVudF9kYXRlIjoiMjAwMy0wMi0wMSIsImxhc3RfbG9naW4iOiIyMDEyLTAxLTA1IDEzOjE3OjIxIiwiY3JlYXRlZCI6IjIwMDktMDctMTAgMTk6MTM6NTMiLCJtb2RpZmllZCI6IjIwMjItMDUtMTYgMTQ6MTc6MzMiLCJ1c2VybmFtZSI6ImF5bWFucmIiLCJwYXNzd29yZCI6IjBlMmViMGExYjYwZTUwNjYwM2I5NGQ0ODZjMjYzNzg3ZjljNDhlYjEiLCJicmFuY2hfaWQiOiIxIiwiYWN0aXZlIjp0cnVlLCJpc192aXNpYmxlIjp0cnVlLCJvbmxpbmUiOnRydWUsImFzc2lnbmVkX3JlcXVlc3RzIjoiMCIsIm1hbmFnZXJfaWQiOiIzIiwidGltZV9zaGVldF9pZCI6IjExIiwic2hlZXRfaWQiOm51bGwsInRva2VuX2FjdGl2ZSI6IjIwMTItMTEtMTkgMTQ6NTY6MzIiLCJ3c190b2tlbiI6IklmOkdnMCVtUVtxZEUqPDhEVDB3LiFtcz9AWFZXd2gxIiwibGFzdF9wYXNzd29yZF9jaGFuZ2VkIjoiMjAyMi0wNS0xNiAxNDoxNzozMyIsImNvbXBhbnlfaWQiOiIxIiwiZm9yY2VfcGFzc3dvcmRfY2hhbmdlIjpmYWxzZSwicHVzaF9idWxsZXRfdG9rZW4iOiJPbWdpRGhOSXp5V09ZOHNvRDNobFJLM2hFMFNqbU5qdCIsImlzX2FjY2Vzc2libGUiOnRydWUsImFsbG93X2lwcyI6bnVsbCwibm90aWZpY2F0aW9uX3Rva2VuIjpudWxsLCJhbGxvd19vdGhlcl9jb21wYW55X2RlcGFydG1lbnRzIjpmYWxzZSwiZXhjbHVkZV9jb21wYW5pZXNfaWRzIjpudWxsfX19.hS22E5QJbR-55qYm4gOgGjIbNkNQvu4Az5OFC7PLE5w',
      },
    });

    return response.data;
  } catch (error) {
    if (__DEV__) console.error('GetRequestsApi', error, error.response);
  }
};

export default GetRequests;
