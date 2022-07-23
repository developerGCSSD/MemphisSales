import React, { useState } from 'react';
import { View, Image } from 'react-native';
import LoadingView from '../LoadingView'
const LoadableImage = ({ url, imageStyle }) => {

    const [isImageLoading, setImageLoading] = useState(true)
    return (
        <View>
            <Image
                source={{ uri: url }}
                onLoadEnd={() => setImageLoading(false)}
                style={imageStyle}
            />
            {isImageLoading && <LoadingView />}
        </View>
    )

};

export default LoadableImage;
