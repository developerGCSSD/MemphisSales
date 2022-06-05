export default authReducer = (state = {}, action) => {
  switch (action.type) {
    case 'CLEAR':
      return {systemUser: state.systemUser};
    case 'SYSTEM_LOGIN':
      return {
        ...state,
        systemUser: action.payload,
      };
    case 'RETRIEVE_DATA':
      return {
        ...state,
        systemUser: action.payload,
      };
    default:
      return state;
  }
};
