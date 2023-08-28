import axios from 'axios'
import { Alert } from 'react-native';
import * as RootNavigation from '../../src/navigation/rootNavigation';
import { removeUserSession, retrieveUserSession } from '../../src/res/Methods';
import Toast from 'react-native-toast-message';

axios.interceptors.response.use(
    response => {

        console.log('API Response:', { Response: response.data, url: response.config.url })

        return response;
    },

    async error => {

        if (error.code == 'ECONNABORTED')
        Alert.alert(error.message);
        if (error.response.status === 401) {
            Toast.show({
                position: 'bottom',
                topOffset: 10,
                type: 'error',
                text1: 'Unauthorized',
              });            
            RootNavigation.navigate('Login');
            removeUserSession('userToken')
        } else {
            Toast.show({
                position: "bottom",
                topOffset: 10,
                type: 'error',
                text1: error?.message,
              });            
              return false
        }
        return Promise.reject(error);

    }
)