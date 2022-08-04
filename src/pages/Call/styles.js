import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../res/colors';

const { width, height } = Dimensions.get('window');
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#232323',
        alignItems: 'center',
    },

    onEndCallButton: {
        width: width * 0.2,
        height: width * 0.2,
        borderRadius: width + height / 2,
        backgroundColor: COLORS.red,
        justifyContent: 'center',
        alignItems: 'center',
    },
    onEndCallButtonContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        marginBottom: height * 0.1
    },
    callDetails: {
        alignItems: 'center',
        justifyContent: 'center',
        height: '20%',
        width: '100%',
    },
    phoneNumberText: {
        color: COLORS.white,
        fontSize: width * 0.08,

    },
    callingText: {
        color: COLORS.lightGrey2,
        fontSize: width * 0.04,
        marginTop: 10

    },
    callOptions: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        height: '30%',
    },
    callOptionsItem: {
        padding: 10,
        backgroundColor: COLORS.grey1,
        width: width * 0.17,
        height: width * 0.17,
        borderRadius: width + height / 2,
        alignItems: 'center',
        justifyContent: 'center'
    }
});

export default styles;
