import React from 'react';
import {
    View,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { COLORS } from '../../res/colors'
export default function LoadingView({ color }) {

    return (
        <View style={styles.container}>
            <ActivityIndicator size="small" color={color || COLORS.purple} />
        </View>
    );

}
const styles = StyleSheet.create({
    container: {
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        opacity: 0.7,
        justifyContent: "center",
        alignItems: "center",
    }
});