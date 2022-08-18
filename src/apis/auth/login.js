import {baseUrl} from '../baseUrl';
import axios from 'axios';

const Login = data => {
  console.log('Login', `${baseUrl}/api-auth/login`, data);

  return axios.post(`${baseUrl}/api-auth/login`, data, {
    headers: {
      'Content-Type': 'application/json',
      type: 'api',
    },
  });
};

export default Login;
