import axios from 'axios';
import {stagingUrl} from '../baseUrl';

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

  const response = await axios.post(
    `${stagingUrl}/travel/whatsapp/send_message`,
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
