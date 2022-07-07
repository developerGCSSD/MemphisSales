export default settingDataReducer = (state = {}, action) => {
  switch (action.type) {
    case 'CLEAR':
      return {};
    case 'GET_NOTIFICATIONS':
      return {
        ...state,
        notifications: action.payload,
      };
    default:
      return state;
  }
};
