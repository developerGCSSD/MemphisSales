/**
 * @format
 */

import {AppRegistry, Text, TextInput} from 'react-native';
import messaging from '@react-native-firebase/messaging';
import notifee from '@notifee/react-native';
import App from './App';
import {name as appName} from './app.json';
import {storeUserSession} from './src/res/Methods';

messaging().setBackgroundMessageHandler(async remoteMessage => {
  storeUserSession('notification', remoteMessage);
  notifee
    .incrementBadgeCount()
    .then(() => {
      console.log('BADGE COUNT INCREMENT');
      console.log('MESSAGE HANDLED IN THR BACKGROUND! ', remoteMessage);
    })
    .catch(error => console.log('BADGE COUNT INCREMENT', error));
});

Text.defaultProps = Text.defaultProps || {};
Text.defaultProps.allowFontScaling = false;
Text.defaultProps.selectable = true;
TextInput.defaultProps = TextInput.defaultProps || {};
TextInput.defaultProps.allowFontScaling = false;
AppRegistry.registerComponent(appName, () => App);
