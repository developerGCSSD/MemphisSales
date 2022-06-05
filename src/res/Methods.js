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