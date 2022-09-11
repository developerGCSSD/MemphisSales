import EncryptedStorage from 'react-native-encrypted-storage';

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
  const email = target
  return email.replace(/(\w{2})[\w.-]+@([\w.]+\w)/, "$1***@$2")
};

export const hidePhoneNumber = target => {
  const phone = target
  return phone.slice(0, 3) + phone.slice(3).replace(/.(?=...)/g, '*');
};

export const hideUserData = text => {
  const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi;
  let message = text
  if (message.match(emailRegex) != null) {
    message.match(emailRegex).forEach(function (txt) {
      message = message.replace(txt, hideEmail(txt));
    });
  }

  const phoneRegex = /(?:[-+() ]*\d){10,13}/g;

  if (message.match(phoneRegex) != null) {
    message.match(phoneRegex).forEach(function (txt) {
      if (message.match(/\d{4}-\d{2}-\d{2}/) === null) {
        message = message.replace(txt, hidePhoneNumber(txt));
      }
    });
  }
  return message
};