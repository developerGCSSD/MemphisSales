import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { COLORS } from '../../res/colors';
import styles from './styles';

const ListFooterComponent = ({ viewStyles, textStyles }) => {


    return (
        <View
            style={viewStyles}>
            <ActivityIndicator color={COLORS.purple} size={'large'} />
            <Text
                style={{ ...styles.loadingText, ...textStyles }}>
                Loading...
            </Text>
        </View>
    )
};

export default ListFooterComponent;
