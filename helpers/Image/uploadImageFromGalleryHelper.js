import { Alert } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';


const uploadImageFromGallery = async (imageOptions = {}) => new Promise((resolve) => {

    const options = {
        mediaType: 'photo',
        includeBase64: true,
        quality: 0.9,
        maxWidth: 700,
        maxHeight: 600,
        ...imageOptions
    };

    launchImageLibrary(options, async (response) => {

        const [assets] = response.assets


        if (assets) {
            if (assets.fileSize < 10485760) {
                resolve(assets)
            }

            else

                Alert.alert(('general.max_image_size_error'))

        }
    });

});

export default uploadImageFromGallery