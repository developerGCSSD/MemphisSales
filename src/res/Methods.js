import EncryptedStorage from 'react-native-encrypted-storage';
import Toast from 'react-native-toast-message';
import { topTabData } from './constants';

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
  if (message.match(emailRegex) != null) {
    message.match(emailRegex).forEach(function (txt) {
      message = message.replace(txt, hideEmail(txt));
    });
  }

  const phoneRegex = /(?:[-+() ]*\d){10,13}/g;

  if (message.match(phoneRegex) != null) {
    message.match(phoneRegex).forEach(function (txt) {
      message = message.replace(txt, hidePhoneNumber(txt));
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

export const getScreenName = communicationType =>
  communicationType == 'WhatsApp' ? 'WhatsAppMessage' : 'Message';

export const getTopTabData = (communicationType) =>
  communicationType == 'WhatsApp'
    ? topTabData.filter(item => item.type != 'bookmark')
    : topTabData;

export const getLatestDate = array =>
  array.reduce((a, b) => {
    return new Date(a.date) > new Date(b.date) ? a : b;
  });
