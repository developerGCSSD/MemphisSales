import {baseUrl} from '../baseUrl';
import axios from 'axios';
const AuditLog = async (screenRouteName, screenActionName, token, auditLogArray) => {
  
  const params = {
    ...(auditLogArray?.length > 0 && { logs: auditLogArray })
  };
  let url = `${baseUrl}/audit_log/log/${screenRouteName}/${screenActionName}`;
  try {
    const response = await axios.post(url, params, {
      headers: {
        'Content-Type': 'application/json',
        JWToken: token,
        type: 'api',
      },
    });
    // console.log('Log Response from audit logs:', response)
    return response.data.Data;
  } catch (error) {
    if (__DEV__) console.error(error.response);
  }
};

export default AuditLog;
