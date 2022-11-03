import { Alert } from 'react-native';
import DocumentPicker from 'react-native-document-picker'

const uploadFileFromPhone = async () => new Promise((resolve) => {

    const options = {
        type: '*/*',
        allowMultiSelection:false,
        copyTo:"documentDirectory",
        mode:"open",
        
    };

    DocumentPicker.pick(options, async (response) => {

        console.log("response from file",response);

      
    });

});

export default uploadFileFromPhone