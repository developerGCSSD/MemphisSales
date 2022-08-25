import axios from 'axios';
import { baseUrl } from '../baseUrl';

const RegisterUser = async (values) => {

    const { name, email, password, confirmPassword, address, dateOfBirth, username, phoneNumber } = values;
    const formData = new FormData();
    formData.append('name', name);
    formData.append('personal_mail', email);
    formData.append('password', password);
    formData.append('confirm_password', confirmPassword);
    formData.append('address', address);
    formData.append('dob', dateOfBirth);
    formData.append('username', username);
    formData.append('personal_phone', phoneNumber);

    const response = await axios.post(`${baseUrl}/staff/register`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    console.log('RegisterUser: ', response);
    return response.data
};

export default RegisterUser;
