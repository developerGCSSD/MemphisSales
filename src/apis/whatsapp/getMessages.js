import axios from 'axios';
import {baseUrl} from '../baseUrl';

const getWhatsAppMessages = async (
  pageNumber,
  recipientPhoneNumber,
  requestId,
  token,
) => {
  console.log(recipientPhoneNumber, 'Whatsapp Number');
  console.log('getWhatsAppMessages', `${baseUrl}/travel/whatsapp/get_messages`);

  let data = new URLSearchParams();
  data.append('size', 10);
  data.append('page', pageNumber);
  data.append('client_phone', recipientPhoneNumber.replace('+', ''));
  data.append('request_id', requestId);

  const response = await axios.post(
    `${baseUrl}/travel/whatsapp/get_messages`,
    data.toString(),
    {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8',
        JWToken: token,
        type: 'api',
      },
    },
  );
  console.log("response from get whatsapp messages",response);
  return response.data;
};

export default getWhatsAppMessages;
