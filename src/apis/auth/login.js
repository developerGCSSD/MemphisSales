import {stagingUrl} from '../baseUrl';
import axios from 'axios';

const Login = data => {
  return axios.post(`${stagingUrl}/api-auth/login`, data, {
    headers: {
      'Content-Type': 'application/json',
      type: 'api',
    },
  });
};

export default Login;
