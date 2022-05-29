export default settingDataReducer = (state = {}, action) => {
  switch (action.type) {
    case 'CLEAR':
      return {languages: state.languages};
    case 'GET_NOTIFICATIONS':
      return {
        ...state,
        notifications: action.payload,
      };
    default:
      return state;
  }
};
