import axios from "axios";
import { stagingUrl } from "../baseUrl";

const getWhatsAppMessages = async (
  pageNumber,
  recipientPhoneNumber,
  requestId,
  token,
) => {
  console.log(recipientPhoneNumber, 'Whatsapp Number');

  let data = new URLSearchParams();
  data.append('size', 10);
  data.append('page', pageNumber);
  data.append('client_phone', recipientPhoneNumber.replace('+', ''));
  data.append('request_id', requestId);
  const response = await axios.post(
    `${stagingUrl}/travel/whatsapp/get_messages`,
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

export default getWhatsAppMessages;
