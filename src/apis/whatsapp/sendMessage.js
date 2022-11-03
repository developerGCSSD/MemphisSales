import axios from 'axios';
import {baseUrl} from '../baseUrl';

export const SendWhatsAppMessage = async (
  recipientPhoneNumber,
  message,
  requestId,
  token,
) => {
  var data = new URLSearchParams();
  data.append('text', message);
  data.append('type', 'text');
  data.append('client_phone', recipientPhoneNumber.replace('+', ''));
  data.append('request_id', requestId);

  console.log('SendWhatsAppMessage', `${baseUrl}/travel/whatsapp/send_message`);
  console.log("data from send message",data,"token",token);
  const response = await axios.post(
    `${baseUrl}/travel/whatsapp/send_message`,
    data.toString(),
    {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8',
        JWToken: token,
        type: 'api',
      },
    },
  );

  return response.data;
};
