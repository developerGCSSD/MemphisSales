import axios from 'axios';
import {baseUrl} from '../baseUrl';

export const SendWhatsAppTemplate = async (
  templateName,
  recipientPhoneNumber,
  requestId,
  body,
  clientName,
  staffName,
  token,
) => {
  console.log(
    templateName,
    recipientPhoneNumber,
    requestId,
    body,
    clientName,
    staffName,
    token,
  );
  var data = new URLSearchParams();
  data.append('template_name', templateName);
  data.append('type', 'template');
  data.append('client_phone', recipientPhoneNumber.replace('+', ''));
  data.append('request_id', requestId);
  data.append('body', body);
  data.append('client_name', clientName);
  data.append('staff_name', staffName);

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
  console.log(`whatsApp template send successfully`,response);


  return response.data;
};
