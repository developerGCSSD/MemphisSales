import messaging from '@react-native-firebase/messaging';
import notifee from '@notifee/react-native';
import { Platform } from 'react-native';
import { storeUserSession } from '../res/Methods';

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
      console.log("fcm Token",fcmToken);
      if (fcmToken) onRegister(fcmToken);
      else console.error(`FCM Service user doesn't have a device token`);
    })
    .catch(error => console.error('FCM Service getToken rejected', error));
};

export const requestPermission = onRegister => {
  messaging()
    .requestPermission()
    .then(res => {
      console.log('res from permession', res);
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
      storeUserSession('notification', remoteMessage).then(() => {
        console.log(`notification opened from a background state ${remoteMessage}`)
        onOpenNotification(remoteMessage);

      })


    }
  });

  //when the application is oppened from a quite state
  messaging().getInitialNotification()
    .then(remoteMessage => {

      notifee
        .incrementBadgeCount()
        .then(() => console.log('BADGE COUNT INCREMENT'))
        .catch(error => console.log('BADGE COUNT INCREMENT', error));


      if (remoteMessage) {
        storeUserSession('notification', remoteMessage).then(() => {
          console.log(`notification opened from a quite state ${remoteMessage}`)
        })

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
      let notification = remoteMessage.notification;

      const channelId = await notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
      });
      notifee
        .displayNotification({
          title: notification.title,
          body: notification.body,
          data: remoteMessage?.data,

          android: {
            channelId,
            pressAction: {
              id: 'nav',
            },
          },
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
