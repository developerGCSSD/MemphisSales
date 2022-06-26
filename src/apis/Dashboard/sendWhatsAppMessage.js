import axios from 'axios';

const SendWhatsAppMessage = async (recipientPhoneNumber, message) => {

  const data = {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to: recipientPhoneNumber,
    type: "template",
    template: {
      name: "demo",
      language: {
        code: "en_US"
      },
      components: [
        {
          type: "body",
          parameters: [
            {
              type: "text",
              text: message
            }
          ]
        }
      ]
    }
  }

  const token = 'EAAExlzfCdM8BAF11N83KrvGYviWnaGQA0o6oD92rCTokCNBhVyelOA3ZAfeVgxBkcEAmLkx8TR20WxE7HNex9rYIcTDewcjY3O43MPsBNadLb8ZCdQTZCN9qPoD5Te3JIvDHbE4smTVEZAXEQOugQogKEGZAlJF5RwVjAC4pzZC2JmA4KpHRId'

  const response = await axios.post('https://graph.facebook.com/v14.0/107930341948413/messages', data,
    {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      },
    },
  );
  return response.data;

};

export default SendWhatsAppMessage;
