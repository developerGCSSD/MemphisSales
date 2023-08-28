import axios from 'axios';
import { baseUrl } from '../baseUrl';

export const RecordUserCall = async (
  callSid,
  method,
) => {
  try {
    let url = `${baseUrl}/voice/twilio/call_recording_details/${callSid}/${method}`
    console.log("url url url from create recording", url);
    const response = await axios.post(url);
    console.log("create calling recording successfully", response?.data);
    return response?.data
  } catch (error) {
    console.error("Create record calling recording fail", error);
  }
};

export const GetRecordUserCall = async (
  callSid,
  method
) => {

  try {
    let url = `${baseUrl}/voice/twilio/call_recording_details/${callSid}/${method}`
    console.log("url url url from get recording", url);
    const response = await axios.get(url);
    return response?.data
  } catch (error) {
    console.error("get record calling recording fail", error);
  }

};

