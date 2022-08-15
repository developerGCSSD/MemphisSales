export default settingDataReducer = (state = {}, action) => {
  switch (action.type) {
    case 'CLEAR':
      return {};
    case 'GET_NOTIFICATIONS':
      return {
        ...state,
        notifications: action.payload,
      };
    case 'GET_STATUS_COUNT':
      return {
        ...state,
        statusCount: action.payload,
      };
    default:
      return state;
  }
};
