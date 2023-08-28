import axios from 'axios';
import {baseUrl} from '../baseUrl';
export const SendWhatsAppDocument = async (
  recipientPhoneNumber,
  message,
  requestId,
  file,
  caption,
  token,
) => {
  const data = new FormData();
  data.append('text', message);
  data.append('type', 'document');
  data.append('client_phone', recipientPhoneNumber?.replace('+', ''));
  data.append('request_id', requestId);
  file?.forEach((element, i) => {
    const newFile = {
      uri: element?.uri,
      type: element?.type,
      name: element?.name,
    };
  data.append('file', newFile);
  });  
  data.append('caption', caption);
  console.log("data from send documnet",data);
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
