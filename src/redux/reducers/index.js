import {combineReducers} from 'redux';
import authReducer from './authReducer';
import settingDataReducer from './settingDataReducer';

export default combineReducers({
  authReducer,
  settingDataReducer,
});
