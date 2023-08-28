import {baseUrl} from '../baseUrl';
import axios from 'axios';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
const EditClientPhoneNumber = async (client_id,phone_number,token) => {
  let axiosInstance = axios.create()
  console.log(
    'EditClientPhoneNumber',
    `${baseUrl}/request/update_phone_number/${client_id}/${phone_number}`,
  );

  try {
    const response = await axiosInstance.post(
        `${baseUrl}/request/update_phone_number/${client_id}/${phone_number}`
      //   ,{
      //   // headers: {
      //   //   // type: 'api',
      //   //   JWToken: token,
      //   // },
      // }
    );
    Toast.show({
      position: 'bottom',
      bottomOffset: 20,
      type: 'success',
      text1: response?.data?.msg,
    });
    console.warn("Client phone number after edit", response)
    return response.data;
  } catch (error) {
    if (__DEV__) console.error('EditClientPhoneNumber', error, error.response);
  }
};

export default EditClientPhoneNumber;
