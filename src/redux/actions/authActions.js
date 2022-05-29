import SyncStorage from 'sync-storage';
import Login from '../../apis/auth/login';

export function systemLogin(onSuccess) {
  const systemLoginData = {
    Staff: {
      username: 'fayez',
      password: 'fayez',
      device_token: SyncStorage.get('FCMToken'),
    },
  };

  return function (dispatch) {
    return Login(systemLoginData).then(
      response => {
        dispatch({
          type: 'SYSTEM_LOGIN',
          payload: response,
        });
        onSuccess();
      },

      error => console.error(error, 'SYSTEM_LOGIN ACTION'),
    );
  };
}
