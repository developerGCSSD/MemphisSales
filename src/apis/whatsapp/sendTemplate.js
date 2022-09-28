import axios from 'axios';
import {baseUrl} from '../baseUrl';

export const SendWhatsAppTemplate = async (
  templateName,
  recipientPhoneNumber,
  requestId,
  token,
) => {
  console.log(templateName, recipientPhoneNumber, requestId, token);
  var data = new URLSearchParams();
  data.append('template_name', templateName);
  data.append('type', 'template');
  data.append('client_phone', recipientPhoneNumber.replace('+', ''));
  data.append('request_id', requestId);
  data.append('components', {});

  console.log(
    'SendWhatsAppTemplate',
    `${baseUrl}/travel/whatsapp/send_message`,
  );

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
