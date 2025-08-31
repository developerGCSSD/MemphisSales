import Login from '../../apis/auth/login';
 
export function systemLogin(data, onSuccess, onError) {
  return function (dispatch) {
    return Login(data).then(
      response => {
        dispatch({
          type: 'SYSTEM_LOGIN',
          payload: response,
        });
        onSuccess(response);
      },

      error => {
        dispatch({
          type: 'SYSTEM_LOGIN',
          payload: error.response,
        });
        onError(error.response);
        console.error(error.response?.data, 'SYSTEM_LOGIN ACTION');
      },
    );
  };
}
