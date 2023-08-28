import React from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {connect} from 'react-redux';
import Toast from 'react-native-toast-message';
import {
  sendZoomMeetingInvitation,
  startZoomMeeting,
} from '../../apis/zoom/ZoomAPIs';
import initializeTwilio from '../../pages/call/twilioHelper';
import LeadDetailsCard from '../leadDetailsCard';
import {
  overdueColors,
  overdue_status_key,
  statusColor,
} from '../../res/constants';
import { getTopTabData} from '../../res/Methods';
import {COLORS} from '../../res/colors';
import styles from './styles';

const HeaderComponent = props => {
  const {
    navigation,
    communicationType,
    lead,
    statuses,
    statusType,
    smsPress,
    tobTabPress,
    type,
    doFunction
  } = props;
  const {width} = Dimensions.get('window');
  const staffID = lead?.Request?.staff_id;
  const assignPermission =
    props?.systemUser?.AccessPermissions['Assign Sales Leads']?._update;
  const viewMessagesPermission =
    props?.systemUser?.AccessPermissions['Lead Communications']?._read;
  const replyPermission =
    props?.systemUser?.AccessPermissions['Lead Communications']?._create;
  const {first_name, last_name} = lead.Client;
  const clientName = lead.Client.name ?? `${first_name} ${last_name}`;
  let leadStatus = '';

  if (statuses)
    for (const key in statuses) {
      if (key == lead?.Request?.request_status_id)
        leadStatus = {name: statuses[key], key: key};
    }

  const handleTwilioCall = async () => {
    try {
      const identity = lead.Staff.name;
      const clientPhoneNumber = lead.Client.phone;
      // const clientPhoneNumber = "+201289237239";

      await initializeTwilio(identity);
      navigation.navigate('Call', {
        clientPhoneNumber,
        identity,
        clientName,
        lead:lead
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleZoomMeeting = () => {
    startZoomMeeting(lead.Staff.name, lead.Staff.system_mail)
      .then(joinUrl => {
        sendZoomMeetingInvitation(
          lead?.Request?.id,
          joinUrl,
          props.systemUser.token,
        );
      })
      .catch(error => {
        Toast.show({
          position: 'bottom',
          type: 'error',
          text1: 'Zoom Meeting Error',
          text2: error?.response?.data?.message,
        });
      });
  };

  return (
    <>
      {communicationType == 'Email' ? (
        <View>
          <View style={styles.headerView}>
            <Text
              style={{
                ...styles.headerText,
                width: '50%',
              }}>
              Lead {lead?.Request?.id}
            </Text>

            {assignPermission == 1 ? (
              <TouchableOpacity
                style={styles.assignOpacity}
                onPress={() => {
                  navigation.navigate('Assignments', {lead: lead});
                }}>
                <Image
                  style={styles.assignImage}
                  source={
                    staffID == null
                      ? require('../../../assets/images/assign.png')
                      : require('../../../assets/images/whiteDelegate.png')
                  }></Image>
                <Text style={styles.text}>
                  {staffID == null ? 'Assign' : 'Delegate'}
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>

          <LeadDetailsCard
            doFunction={doFunction}
            props={props}
            lead={lead}
            status={leadStatus ? leadStatus.name : lead?.RequestStatus?.title}
            statusColor={
              leadStatus
                ? statusColor.filter(item =>
                    item.id.includes(parseInt(leadStatus.key)),
                  )[0]?.color
                : statusColor.filter(item =>
                    item.id.includes(parseInt(lead?.RequestStatus?.id)),
                  )[0]?.color
            }
            overdue={
              overdue_status_key.filter(
                item => item.return == lead?.Request?.overdue_status_key,
              )[0]?.display ?? 'Missing Date'
            }
            overdueColor={
              lead?.Request?.overdue_status_key
                ? overdueColors.filter(
                    item => item.name == lead?.Request?.overdue_status_key,
                  )[0].color
                : COLORS.orange
            }
            type={statusType}
          />
        </View>
      ) : null}

      {viewMessagesPermission == 1 ? (
        <>
          {communicationType != 'WhatsApp' ? (
            <>
              {communicationType != 'Other' ? (
                <Text style={styles.headerText}>Communication</Text>
              ) : null}

              {replyPermission == 1 ? (
                <View
                  style={{
                    ...styles.actionButtonsRow,
                    width:
                      communicationType != 'WhatsApp'
                        ? width * 0.95
                        : width * 0.7,
                  }}>
                  {communicationType != 'WhatsApp' ? (
                    <TouchableOpacity
                      style={styles.newReplyOpacity}
                      onPress={() => {
                        navigation.navigate('Message', {
                          lead: lead,
                        });
                      }}>
                      <Text style={styles.text}>New Reply</Text>
                    </TouchableOpacity>
                  ) : null}

                  <TouchableOpacity
                    disabled={
                      lead.Client.phone == null || lead.Client.phone.length == 0
                    }
                    style={{
                      ...styles.newReplyOpacity,
                      backgroundColor:
                        lead.Client.phone == null ||
                        lead.Client.phone.length == 0
                          ? '#F5F5F5'
                          : COLORS.blue,
                    }}
                    onPress={smsPress}>
                    <Text
                      style={{
                        ...styles.text,
                        color:
                          lead.Client.phone == null ||
                          lead.Client.phone.length == 0
                            ? 'rgba(0,0,0,0.2)'
                            : COLORS.white,
                      }}>
                      SMS
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.newReplyOpacity}
                    onPress={handleZoomMeeting}>
                    <Text style={styles.text}>Zoom</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    disabled={
                      lead.Client.phone == null || lead.Client.phone.length == 0
                    }
                    style={{
                      ...styles.newReplyOpacity,
                      backgroundColor:
                        lead.Client.phone == null ||
                        lead.Client.phone.length == 0
                          ? '#F5F5F5'
                          : COLORS.blue,
                    }}
                    onPress={handleTwilioCall}>
                    <Text
                      style={{
                        ...styles.text,
                        color:
                          lead.Client.phone == null ||
                          lead.Client.phone.length == 0
                            ? 'rgba(0,0,0,0.2)'
                            : COLORS.white,
                      }}>
                      Call
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : null}
            </>
          ) : null}

          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              ...styles.topTabList,
              width: communicationType == 'WhatsApp' ? width * 0.75 : '100%',
            }}
            scrollEnabled={false}
            data={getTopTabData(communicationType)}
            renderItem={({item}) => (
              <TouchableOpacity onPress={() => tobTabPress(item.type)}>
                <Text
                  style={{
                    ...styles.topTabText,
                    color:
                      type == item.type
                        ? COLORS.black
                        : 'rgba(51, 51, 51, 0.5)',
                  }}>
                  {item.text}
                </Text>
              </TouchableOpacity>
            )}></FlatList>
        </>
      ) : null}
    </>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'HEADER COMPONENT');

  return {
    systemUser: state.authReducer?.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(HeaderComponent);
