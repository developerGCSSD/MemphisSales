import messaging from '@react-native-firebase/messaging';
import notifee, {AndroidStyle} from '@notifee/react-native';
import {Platform} from 'react-native';

export const notificationRegister = (onRegister, onOpenNotification) => {
  createNotificationsListners(onRegister, onOpenNotification);
};

export const registerAppWithFCM = async () => {
  if (Platform.OS == 'ios') {
    await messaging().registerDeviceForRemoteMessages();
    await messaging().setAutoInitEnabled(true);
  }
};

export const getToken = onRegister => {
  messaging()
    .getToken()
    .then(fcmToken => {
      if (fcmToken) onRegister(fcmToken);
      else console.error(`FCM Service user doesn't have a device token`);
    })
    .catch(error => console.error('FCM Service getToken rejected', error));
};

export const requestPermission = onRegister => {
  messaging()
    .requestPermission()
    .then(() => {
      registerAppWithFCM().then(() => {
        getToken(onRegister);
      });
    })
    .catch(error =>
      console.error('FCM Service request permission rejected', error),
    );
};

export const createNotificationsListners = (onRegister, onOpenNotification) => {
  //when the application is running, but in the background
  messaging().onNotificationOpenedApp(remoteMessage => {
    notifee
      .incrementBadgeCount()
      .then(() => console.log('BADGE COUNT INCREMENT'))
      .catch(error => console.log('BADGE COUNT INCREMENT', error));

    if (remoteMessage) {
      console.log(
        'FCM Service when the application is running, but in the background',
        remoteMessage,
      );
      onOpenNotification(remoteMessage);
    }
  });

  //when the application is oppened from a quite state
  messaging().getInitialNotification(remoteMessage => {
    notifee
      .incrementBadgeCount()
      .then(() => console.log('BADGE COUNT INCREMENT'))
      .catch(error => console.log('BADGE COUNT INCREMENT', error));

    console.log(
      'FCM Service when the application is oppened from a quite state',
      remoteMessage,
    );
    if (remoteMessage) {
      onOpenNotification(remoteMessage);
    }
  });

  //foreground state messages
  messaging().onMessage(async remoteMessage => {
    notifee
      .incrementBadgeCount()
      .then(() => console.log('BADGE COUNT INCREMENT'))
      .catch(error => console.log('BADGE COUNT INCREMENT', error));

    console.log('FCM Service foreground state messages', remoteMessage);
    if (remoteMessage) {
      let notification = null;
      if (Platform.OS == 'ios') notification = remoteMessage.data.notification;
      else notification = remoteMessage.notification;
      //onOpenNotification(remoteMessage);

      console.log(notification, 'notification');

      const channelId = await notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
      });

      Platform.OS == 'ios'
        ? notifee
            .requestPermission({alert:false,sound:false,criticalAlert:true})
            .then(res => console.log('Permission granted for', res))
            .catch(err => console.log('Permission denied', err))
        : null;

      // Display a notification
      notifee
        .displayNotification({
          title: notification.title,
          body: notification.body,
          android: {
            channelId,
            pressAction: {
              id: 'nav',
            },
          },
          ios: {
            critical: true,
            interruptionLevel: 'timeSensitive',
            foregroundPresentationOptions: {
              badge: true,
              sound: false,
              banner: true,
              alert:false,
              list: true,
            }}
        })
        .then(res => {
          console.log('FOREGROUND RES', res);
        })
        .catch(err => {
          console.log('FOREGROUND ERR', err);
        });
    }
  });

  //triggered when have new token
  messaging().onTokenRefresh(fcmToken => {
    console.log('FCM Service new token refresh');
    onRegister(fcmToken);
  });
};
