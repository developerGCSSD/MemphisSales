import { baseUrl } from '../baseUrl';
import axios from 'axios';
import { Alert } from 'react-native';
const deleteAccount = (id, onDeletePress) => {

    try {

        Alert.alert('Delete Account', 'Are you sure you want to delete this account?',
            [
                {
                    text: 'Cancel',
                    onPress: () => { },
                    style: 'cancel',
                },
                {
                    text: 'Confirm',
                    onPress: async () => {

                        await axios.get(`${baseUrl}/staff/deactivate_staff/${id}`);

                        Alert.alert('Confirmation', 'Your account has been deleted successfully',
                            [
                                {
                                    text: 'Ok',
                                    onPress: () => onDeletePress(),
                                }
                            ],
                            {
                                cancelable: false
                            }
                        );
                    },
                },

            ]
        );

    } catch (error) {

        Alert.alert('Error', 'An error occurred while deleting your account')

    }

};

export default deleteAccount;
