import axios from 'axios';
import {baseUrl} from '../baseUrl';

export const SendWhatsAppImage = async (
  recipientPhoneNumber,
  message,
  requestId,
  file,
  caption,
  token,
) => {
   
 const data = new FormData();

  data.append('text', message);
  data.append('type', 'image');
  data.append('client_phone', recipientPhoneNumber.replace('+', ''));
  data.append('request_id', requestId);
  file?.forEach((element, i) => {
    const newFile = {
      uri: element?.path,
      type: element?.mime,
      name: element?.path.split('/').pop(),
    };

    data.append('file', newFile);
  });  
    data.append('caption', caption);

    console.log("data from send image",data);
  const response = await axios.post(
    `${baseUrl}/travel/whatsapp/send_message`,
    data,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
        JWToken: token,
        type: 'api',
      },
    },
  );
console.log("message successfully sent",response);
  return response.data;
};
