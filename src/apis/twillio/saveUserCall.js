import axios from 'axios';
import { baseUrl } from '../baseUrl';

export const SaveUserCall = async (
  to,
  from,
  staffId,
  requestId,
  callSid,
  dialCallStatus,
  duration,
  recordingSid,
  recordingUrl,
  token,
  
) => {
  var data = new URLSearchParams();

  data.append('to', to);
  data.append('from', from);
  data.append('staff_id', staffId);
  data.append('request_id', requestId);
  data.append('CallSid', callSid);
  data.append('AccountSid', 'ACd36fc1897767e027e2691f3be915c69a');  
  data.append('DialCallStatus', dialCallStatus);
  data.append('ApplicationSid', "APa2709c4bd02262718355a3d934111c0f");
  data.append('RecordingDuration', duration);  
  data.append('RecordingSid', recordingSid );  
  data.append('RecordingUrl', recordingUrl);  

  console.log("data from call_callback after add DialCallStatus", data);


  try {
    const response = await axios.post(
      `${baseUrl}/voice/twilio/call_callback`,
      data.toString(),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8',
          JWToken: token,
          type: 'api',
        },
      },
    );
    console.log("calling saved", response?.data);
    return response?.data
  } catch (error) {
    console.error("calling err in save call log", error);
  }

};
