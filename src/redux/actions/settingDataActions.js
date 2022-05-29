import GetUserNotifications from '../../apis/notification/getUserNotifications';

export function getNotifications(userId, state, token) {
  return function (dispatch) {
    return GetUserNotifications(userId, state, token).then(
      response =>
        dispatch({
          type: 'GET_NOTIFICATIONS',
          payload: response,
        }),
      error => console.error(error.response, 'GET NOTIFICATIONS ACTION'),
    );
  };
}
