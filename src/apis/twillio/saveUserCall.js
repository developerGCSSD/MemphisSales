import axios from 'axios';
import { baseUrl } from '../baseUrl';

export const SaveUserCall = async (
  to,
  from,
  staffId,
  requestId,
  callSid,
  token,
) => {
  var data = new URLSearchParams();
  data.append('to', to);
  data.append('from', from);
  data.append('staff_id', staffId);
  data.append('request_id', requestId);
  data.append('CallSid', callSid);
  data.append('ApplicationSid', "APa2709c4bd02262718355a3d934111c0f");
  data.append('single_call', 0);

  console.log("data from call_callback new", data);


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
