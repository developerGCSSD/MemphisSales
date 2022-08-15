import GetStatusCount from '../../apis/dashboard/getStatusCounts';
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

export function getStatusCount(userId, token) {
  return function (dispatch) {
    return GetStatusCount(userId, token).then(
      response =>
        dispatch({
          type: 'GET_STATUS_COUNT',
          payload: response,
        }),
      error => console.error(error.response, 'GET STATUS COUNT ACTION'),
    );
  };
}
