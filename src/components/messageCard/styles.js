import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../res/colors';

const { width, height } = Dimensions.get('window');
const styles = StyleSheet.create({

    flatListView: {
        borderColor: COLORS.lightGrey3,
        justifyContent: 'space-between',
        flexDirection: 'row',
        marginBottom: 7,
        paddingVertical: 5,
    },

    replyOpacity: {
        justifyContent: 'center',
        alignItems: 'center',
        width: '10%',
    },

    arrowImage: { width: 16, height: 16 },

    quesOpacity: {
        backgroundColor: COLORS.grey,
        padding: 10,
    },

    view: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
    },

    salesName: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.black,
    },

    msgName: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.purple,
    },

    msgDate: {
        fontSize: 12,
        fontWeight: '400',
        color: COLORS.grey1,
        textAlign: 'justify',
    },

});

export default styles;
