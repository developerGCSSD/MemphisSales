import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../res/colors';

const { width, height } = Dimensions.get('window');
const styles = StyleSheet.create({
    loadingText: {
        color: COLORS.purple,
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center',
        padding: 5,
    }
});

export default styles;
