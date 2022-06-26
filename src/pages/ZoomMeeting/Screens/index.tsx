import React, {useEffect, useState, useRef} from 'react';
import {
  Alert,
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Keyboard,
  Platform,
  useWindowDimensions,
} from 'react-native';
import {VideoView} from '../components/video-view';
import {Icon} from '../components/icon';
import {useIsMounted} from '../utils/hooks';
import {
  EventType,
  useZoom,
  ZoomVideoSdkUser,
  ZoomVideoSdkUserType,
  ZoomVideoSdkChatMessage,
  ZoomVideoSdkChatMessageType,
  LiveStreamStatus,
  Errors,
} from '@zoom/react-native-videosdk';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {generateJwt} from '../utils/zoomHelper';
import styles from './styles';
type CallScreenProps = {
  navigation: any;
  route: any;
};

export default function ZoomMeeting({navigation, route}: CallScreenProps) {
  const [isInSession, setIsInSession] = useState(false);
  const [sessionName, setSessionName] = useState('');
  const [users, setUsersInSession] = useState<ZoomVideoSdkUser[]>([]);
  const [fullScreenUser, setFullScreenUser] = useState<ZoomVideoSdkUser>();
  const [chatMessage, setChatMessage] = useState<string>('');
  const [chatMessages, setChatMessages] = useState<ZoomVideoSdkChatMessage[]>(
    [],
  );
  const [contentHeight, setContentHeight] = useState<string | number>('100%');
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(true);
  const [isLongTouch, setIsLongTouch] = useState(false);
  const isLongTouchRef = useRef(isLongTouch);
  const chatInputRef = useRef<TextInput>(null);
  const isMounted = useIsMounted();
  const zoom = useZoom();
  const windowHeight = useWindowDimensions().height;
  let touchTimer: number;
  isLongTouchRef.current = isLongTouch;

  useEffect(() => {
    (async () => {
      try {
        const token = await generateJwt(
          route.params.sessionName,
          route.params.sessionPassword,
          Platform.OS == 'android' ? 0 : 1,
        );
        console.log('token', token);
        await zoom.joinSession({
          sessionName: route.params.sessionName,
          sessionPassword: route.params.sessionPassword,
          token: token,
          userName: `Test ${Platform.OS == 'android' ? 'Client' : 'Sales'}`,
          audioOptions: {
            connect: true,
            mute: false,
          },
          videoOptions: {
            localVideoOn: true,
          },
          sessionIdleTimeoutMins: 100,
        });
      } catch (e) {
        console.log(e);
        Alert.alert('Failed to join the session');
        // setTimeout(() => navigation.goBack(), 1000);
      }
    })();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const sessionJoinListener = zoom.addListener(
      EventType.onSessionJoin,
      async (session: any) => {
        setIsInSession(true);
        zoom.session.getSessionName().then(setSessionName);
        const mySelf: ZoomVideoSdkUser = new ZoomVideoSdkUser(session.mySelf);
        const remoteUsers: ZoomVideoSdkUser[] =
          await zoom.session.getRemoteUsers();
        const muted = await mySelf.audioStatus.isMuted();
        const videoOn = await mySelf.videoStatus.isOn();
        const speakerOn = await zoom.audioHelper.getSpeakerStatus();
        setUsersInSession([mySelf, ...remoteUsers]);
        setIsMuted(muted);
        setIsVideoOn(videoOn);
        setIsSpeakerOn(speakerOn);
        setFullScreenUser(mySelf);
      },
    );

    const sessionLeaveListener = zoom.addListener(
      EventType.onSessionLeave,
      () => {
        setIsInSession(false);
        setUsersInSession([]);
        navigation.goBack();
      },
    );

    const sessionNeedPasswordListener = zoom.addListener(
      EventType.onSessionNeedPassword,
      () => {
        Alert.alert('Meeting Requires Password');
      },
    );

    const sessionPasswordWrongListener = zoom.addListener(
      EventType.onSessionPasswordWrong,
      () => {
        Alert.alert('Wrong Meeting Password');
      },
    );

    const userVideoStatusChangedListener = zoom.addListener(
      EventType.onUserVideoStatusChanged,
      async ({changedUsers}: {changedUsers: ZoomVideoSdkUserType[]}) => {
        const mySelf: ZoomVideoSdkUser = new ZoomVideoSdkUser(
          await zoom.session.getMySelf(),
        );
        changedUsers.map((u: ZoomVideoSdkUserType) => {
          if (mySelf.userId === u.userId) {
            mySelf.videoStatus.isOn().then(on => setIsVideoOn(on));
          }
        });
      },
    );

    const userAudioStatusChangedListener = zoom.addListener(
      EventType.onUserAudioStatusChanged,
      async ({changedUsers}: {changedUsers: ZoomVideoSdkUserType[]}) => {
        const mySelf: ZoomVideoSdkUser = new ZoomVideoSdkUser(
          await zoom.session.getMySelf(),
        );
        changedUsers.map((u: ZoomVideoSdkUserType) => {
          if (mySelf.userId === u.userId) {
            mySelf.audioStatus.isMuted().then(muted => setIsMuted(muted));
          }
        });
      },
    );

    const userJoinListener = zoom.addListener(
      EventType.onUserJoin,
      async ({remoteUsers}: {remoteUsers: ZoomVideoSdkUserType[]}) => {
        if (!isMounted()) return;
        const mySelf: ZoomVideoSdkUser = await zoom.session.getMySelf();
        const remote: ZoomVideoSdkUser[] = remoteUsers.map(
          (user: ZoomVideoSdkUserType) => new ZoomVideoSdkUser(user),
        );
        setUsersInSession([mySelf, ...remote]);
      },
    );

    const userLeaveListener = zoom.addListener(
      EventType.onUserLeave,
      async ({
        remoteUsers,
        leftUsers,
      }: {
        remoteUsers: ZoomVideoSdkUserType[];
        leftUsers: ZoomVideoSdkUserType[];
      }) => {
        if (!isMounted()) return;
        const mySelf: ZoomVideoSdkUser = await zoom.session.getMySelf();
        const remote: ZoomVideoSdkUser[] = remoteUsers.map(
          (user: ZoomVideoSdkUserType) => new ZoomVideoSdkUser(user),
        );
        if (fullScreenUser) {
          leftUsers.map((user: ZoomVideoSdkUserType) => {
            if (fullScreenUser.userId === user.userId) {
              setFullScreenUser(mySelf);
              return;
            }
          });
        } else {
          setFullScreenUser(mySelf);
        }
        setUsersInSession([mySelf, ...remote]);
      },
    );

    const userNameChangedListener = zoom.addListener(
      EventType.onUserNameChanged,
      async ({changedUser}) => {
        setUsersInSession(
          users.map((u: ZoomVideoSdkUser) => {
            if (u && u.userId === changedUser.userId) {
              return new ZoomVideoSdkUser(changedUser);
            }
            return u;
          }),
        );
      },
    );

    const chatNewMessageNotify = zoom.addListener(
      EventType.onChatNewMessageNotify,
      (newMessage: ZoomVideoSdkChatMessageType) => {
        if (!isMounted()) return;
        setChatMessages([
          new ZoomVideoSdkChatMessage(newMessage),
          ...chatMessages,
        ]);
      },
    );

    const liveStreamStatusChangeListener = zoom.addListener(
      EventType.onLiveStreamStatusChanged,
      ({status}: {status: LiveStreamStatus}) => {},
    );

    const eventErrorListener = zoom.addListener(
      EventType.onError,
      async (error: any) => {
        console.log('EventType.onError', error);
        switch (error.errorType) {
          case Errors.SessionJoinFailed:
            Alert.alert('Failed to join the session');
            setTimeout(() => navigation.goBack(), 1000);
            break;
          default:
        }
      },
    );

    return () => {
      sessionJoinListener.remove();
      sessionLeaveListener.remove();
      sessionPasswordWrongListener.remove();
      sessionNeedPasswordListener.remove();
      userVideoStatusChangedListener.remove();
      userAudioStatusChangedListener.remove();
      userJoinListener.remove();
      userLeaveListener.remove();
      userNameChangedListener.remove();
      chatNewMessageNotify.remove();
      liveStreamStatusChangeListener.remove();
      eventErrorListener.remove();
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom, route, users, chatMessages, isMounted]);

  const keyboardHeightChange = (isOpen: boolean, height: number) => {
    if (!isOpen) {
      chatInputRef.current?.clear();
    }
    setIsKeyboardOpen(!isOpen);
    setContentHeight(windowHeight - height);
  };

  // onPress event for FlatList since RN doesn't provide container-on-press event
  const onListTouchStart = () => {
    // @ts-ignore
    touchTimer = setTimeout(() => {
      setIsLongTouch(true);
    }, 200);
  };

  const onListTouchEnd = (event: any) => {
    setIsLongTouch(false);
  };

  const sendChatMessage = () => {
    if (chatMessage) {
      chatInputRef.current?.clear();
      zoom.chatHelper.sendChatToAll(chatMessage);
      setChatMessage('');
    }
  };

  const leaveSession = (endSession: boolean) => {
    zoom.leaveSession(endSession);
    navigation.goBack();
  };

  const onPressAudio = async () => {
    const mySelf = await zoom.session.getMySelf();
    const muted = await mySelf.audioStatus.isMuted();
    setIsMuted(muted);
    muted
      ? zoom.audioHelper.unmuteAudio(mySelf.userId)
      : zoom.audioHelper.muteAudio(mySelf.userId);
  };

  const onPressVideo = async () => {
    const mySelf = await zoom.session.getMySelf();
    const videoOn = await mySelf.videoStatus.isOn();
    setIsVideoOn(videoOn);
    videoOn ? zoom.videoHelper.stopVideo() : zoom.videoHelper.startVideo();
  };

  const onPressMore = async () => {
    const canSwitchSpeaker = await zoom.audioHelper.canSwitchSpeaker();
    let options = [
      {
        text: 'Switch Camera',
        onPress: () => zoom.videoHelper.switchCamera(),
      },
    ];

    if (canSwitchSpeaker) {
      options = [
        ...options,
        {
          text: isSpeakerOn ? 'Turn off Speaker' : 'Turn on Speaker',
          onPress: async () => {
            zoom.audioHelper.setSpeaker(!isSpeakerOn);
            setIsSpeakerOn(!isSpeakerOn);
          },
        },
      ];
    }

    Alert.alert('More Options', '', [
      ...options,
      {text: 'Cancel', onPress: () => {}},
    ]);
  };

  const onPressLeave = async () => {
    const mySelf = await zoom.session.getMySelf();
    const options = [
      {
        text: 'Leave Session',
        onPress: () => leaveSession(false),
      },
    ];

    if (mySelf.isHost) {
      options.unshift({
        text: 'End Session',
        onPress: () => leaveSession(true),
      });
    }

    Alert.alert('Session Action', '', [
      ...options,
      {text: 'Cancel', onPress: () => {}},
    ]);
  };

  const contentStyles = {
    ...styles.container,
    height: contentHeight,
  };

  return (
    <KeyboardAwareScrollView contentContainerStyle={contentStyles}>
      <StatusBar hidden />
      <View style={styles.fullScreenVideo}>
        <VideoView
          user={fullScreenUser}
          sharing={false}
          onPress={() => {
            !isKeyboardOpen && Keyboard.dismiss();
          }}
          fullScreen
        />
      </View>

      <SafeAreaView style={styles.safeArea} pointerEvents="box-none">
        <View style={[styles.contents]} pointerEvents="box-none">
          <View style={styles.topWrapper} pointerEvents="box-none">
            <View style={styles.sessionInfo}>
              <View style={styles.sessionInfoHeader}>
                <Text style={styles.sessionName}>{sessionName}</Text>
                <Icon
                  name={route.params.sessionPassword ? 'locked' : 'unlocked'}
                />
              </View>
              <Text style={styles.numberOfUsers}>
                {`Participants: ${users.length}`}
              </Text>
            </View>

            <View style={styles.topRightWrapper}>
              <TouchableOpacity
                style={styles.leaveButton}
                onPress={onPressLeave}>
                <Text style={styles.leaveText}>{'LEAVE'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.middleWrapper} pointerEvents="box-none">
            <FlatList
              contentContainerStyle={styles.chatList}
              onTouchStart={onListTouchStart}
              onTouchEnd={onListTouchEnd}
              data={chatMessages}
              renderItem={({item}) => (
                <View style={styles.chatMessage}>
                  <Text style={styles.chatUser}>
                    {item.senderUser.userName}:
                  </Text>
                  <Text selectable={true} style={styles.chatContent}>
                    {item.content}
                  </Text>
                </View>
              )}
              keyExtractor={(item, index) =>
                `${String(item.timestamp)}${index}`
              }
              showsVerticalScrollIndicator={false}
              fadingEdgeLength={50}
              inverted
            />
            <View style={styles.controls}>
              <Icon
                containerStyle={styles.controlButton}
                name={isMuted ? 'unmute' : 'mute'}
                onPress={onPressAudio}
              />

              <Icon
                containerStyle={styles.controlButton}
                name={isVideoOn ? 'videoOff' : 'videoOn'}
                onPress={onPressVideo}
              />
              <Icon
                containerStyle={styles.controlButton}
                name="more"
                onPress={onPressMore}
              />
            </View>
          </View>
        </View>

        <View style={styles.bottomWrapper} pointerEvents="box-none">
          {isInSession && isKeyboardOpen && (
            <FlatList
              style={styles.userList}
              contentContainerStyle={styles.userListContentContainer}
              onTouchStart={onListTouchStart}
              onTouchEnd={onListTouchEnd}
              data={users}
              extraData={users}
              renderItem={({item}) => (
                <VideoView
                  user={item}
                  focused={item.userId === fullScreenUser?.userId}
                  onPress={selectedUser => setFullScreenUser(selectedUser)}
                  key={item.userId}
                />
              )}
              keyExtractor={item => item.userId}
              fadingEdgeLength={50}
              decelerationRate={0}
              snapToAlignment="center"
              snapToInterval={100}
              showsHorizontalScrollIndicator={false}
              horizontal
            />
          )}
          <View style={styles.chatInputWrapper}>
            <TextInput
              style={styles.chatInput}
              ref={chatInputRef}
              placeholder={'Type comment'}
              placeholderTextColor="#AAA"
              onChangeText={text => {
                setChatMessage(text);
              }}
              onSubmitEditing={sendChatMessage}
            />
            <View style={[styles.chatSendButton]}>
              <Icon name="chatSend" onPress={sendChatMessage} />
            </View>
          </View>
        </View>

        {!isInSession && (
          <View style={styles.connectingWrapper}>
            <Text style={styles.connectingText}>{'Connecting...'}</Text>
          </View>
        )}
      </SafeAreaView>
    </KeyboardAwareScrollView>
  );
}
