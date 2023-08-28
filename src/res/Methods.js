import EncryptedStorage from 'react-native-encrypted-storage';
import Toast from 'react-native-toast-message';
import {baseUrl} from '../apis/baseUrl';
import {topTabData} from './constants';

export const storeUserSession = async (key, value) => {
  try {
    await EncryptedStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(error, 'STORE STORAGE');
  }
};

export const retrieveUserSession = async key => {
  try {
    const session = await EncryptedStorage.getItem(key);
    return session;
  } catch (error) {
    console.error(error, 'RETRIEVE STORGAE');
  }
};

export const removeUserSession = async key => {
  try {
    await EncryptedStorage.removeItem(key);
  } catch (error) {
    console.error(error, 'REMOVE STORAGE');
  }
};

export const hideEmail = target => {
  const email = target;
  return email?.replace(/(\w{2})[\w.-]+@([\w.]+\w)/, '$1***@$2');
};

export const hidePhoneNumber = target => {
  const phone = target;
  return phone.slice(0, 3) + phone.slice(3).replace(/.(?=...)/g, '*');
};

export const hideUserData = text => {
  const emailRegex =
    /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g;

  let message = text;
  if (message?.match(emailRegex) != null) {
    message?.match(emailRegex).forEach(function (txt) {
      message = message?.replace(txt, hideEmail(txt));
    });
  }

  const phoneRegex = /(?:[-+() ]*\d){10,13}/g;

  if (message?.match(phoneRegex) != null) {
    message?.match(phoneRegex).forEach(function (txt) {
      message = message?.replace(txt, hidePhoneNumber(txt));
    });
  }
  return message;
};

export const checkSensitiveData = message => {
  let sensitiveData = hideUserData(message);
  if (sensitiveData !== message) {
    Toast.show({
      position: 'bottom',
      bottomOffset: 20,
      type: 'error',
      text1: 'Sensitive Data',
      text2: 'Please remove any phone or email from message',
    });
    return false;
  } else {
    return true;
  }
};

export const getTopTabData = communicationType =>
  communicationType == 'WhatsApp'
    ? topTabData.filter(item => item.type != 'bookmark')
    : topTabData;

export const getLatestDate = array =>
  array.reduce((a, b) => {
    return new Date(a.date) > new Date(b.date) ? a : b;
  });

export const getMainFormat = (response, lead, clientName) => {
  const formatResponse =
    response.msg == 'client not found' ||
    response.msg == 'no conversations for this client'
      ? []
      : response.msg?.map(item => {
          const mainFormat = {
            _id: item.WaMes.id,
            createdAt: item.WaMes.created,
            user: {
              _id: item.WaMes.dir == true ? 2 : 1,
              name: item.WaMes.dir == true ? clientName : lead?.Staff.name,
              avatar: item.WaMes.dir == true ? lead?.Client.profile_url : '',
            },
            sent:
              item.WaMes.status == 'sent' && item.WaMes.dir == false
                ? true
                : null,
            received:
              item.WaMes.status == 'delivered' && item.WaMes.dir == false
                ? true
                : null,
            read:
              item.WaMes.status == 'read' && item.WaMes.dir == false
                ? true
                : null,
            pending:
              (!item.WaMes.status || item.WaMes.status == 'failed') &&
              item.WaMes.dir == false
                ? true
                : null,
          };
          if (item.WaMes?.type == 'image')
            return {
              ...mainFormat,
              text: item.WaMes.media_caption,
              image: `${baseUrl}/travel/whatsapp/get_media/${item.WaMes.media_id}/${lead?.Request?.id}`,
            };
          if (item.WaMes?.type == "document")
            return {
              ...mainFormat,
              text:item.WaMes.media_caption ,
              document: `${baseUrl}/travel/whatsapp/get_media/${item.WaMes.media_id}/${lead?.Request?.id}`,
            };
            if (item.WaMes?.type == "sticker")
            return {
              ...mainFormat,
              text:item.WaMes.media_caption ,
              sticker: `${baseUrl}/travel/whatsapp/get_media/${item.WaMes.media_id}/${lead?.Request?.id}`,
            };
          else if (item.WaMes?.type == 'video')
            return {
              ...mainFormat,
              text: item.WaMes.media_caption,
              video: `${baseUrl}/travel/whatsapp/get_media/${item.WaMes.media_id}/${lead?.Request?.id}`,
              videoType: item.WaMes?.media_mime_type?.split('/')[1],
            };
          else
            return {
              ...mainFormat,
              text: item.WaMes.text,
            };
        });

  return formatResponse;
};
