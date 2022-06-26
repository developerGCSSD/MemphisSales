import { StyleSheet, Dimensions } from 'react-native'
const { width } = Dimensions.get("window");
const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: '100%',
        backgroundColor: '#232323',
    },
    fullScreenVideo: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
    },
    connectingWrapper: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    connectingText: {
        fontSize: width * 0.06,
        fontWeight: 'bold',
        color: '#FFF',
    },
    safeArea: {
        flex: 1,
    },
    contents: {
        flex: 1,
        alignItems: 'stretch',
    },
    sessionInfo: {
        width: '55%',
        padding: '4%',
        borderRadius: 8,
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    sessionInfoHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    sessionName: {
        fontSize: width * 0.041,
        fontWeight: 'bold',
        color: '#FFF',
    },
    numberOfUsers: {
        fontSize: width * 0.035,
        color: '#FFF',
    },
    topWrapper: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        padding: 8,
        paddingTop: 16,
    },
    topRightWrapper: {
        paddingTop: 8,
        alignItems: 'flex-end',
    },
    middleWrapper: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
    },
    bottomWrapper: {
        paddingHorizontal: 8,
    },
    leaveButton: {
        paddingVertical: 4,
        paddingHorizontal: 24,
        marginBottom: 16,
        borderRadius: 24,
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    leaveText: {
        fontSize: width * 0.037,
        fontWeight: 'bold',
        color: '#E02828',
    },
    videoInfo: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    videoInfoText: {
        fontSize: width * 0.035,
        color: '#FFF',
    },
    chatList: {
        paddingRight: 16,
    },
    chatMessage: {
        flexDirection: 'row',
        alignSelf: 'flex-start',
        padding: 8,
        marginBottom: 8,
        borderWidth: 2,
        borderRadius: 8,
        borderColor: 'rgba(255,255,255,0.5)',
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    chatUser: {
        fontSize: width * 0.039,
        color: '#CCC',
    },
    chatContent: {
        fontSize: width * 0.039,
        color: '#FFF',
    },
    controls: {
        alignSelf: 'center',
        paddingTop: 24,
    },
    controlButton: {
        marginBottom: 12,
    },
    userList: {
        width: '100%',
    },
    userListContentContainer: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    chatInputWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    chatInput: {
        flex: 1,
        height: 40,
        margin: 8,
        paddingHorizontal: 16,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#666',
        color: '#AAA',
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    chatSendButton: {
        height: 36,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modal: {
        paddingTop: 16,
        paddingBottom: 24,
        paddingLeft: 24,
        paddingRight: 16,
        borderRadius: 8,
        backgroundColor: '#FFF',
    },
    modalTitleText: {
        fontSize: width * 0.045,
        marginBottom: 8,
    },
    modalActionContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    modalAction: {
        marginTop: 16,
        paddingHorizontal: 24,
    },
    modalActionText: {
        fontSize: width * 0.039,
        fontWeight: 'bold',
        color: '#666',
    },
    moreItem: {
        flexDirection: 'row',
        marginTop: 16,
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    moreItemText: {
        fontSize: width * 0.041,
    },
    moreItemIcon: {
        width: 36,
        height: 36,
        marginLeft: 48,
    },
    moreModalTitle: {
        fontSize: width * 0.055,
    },
    renameInput: {
        width: 200,
        marginTop: 16,
        borderWidth: 0,
        borderBottomWidth: 1,
        borderColor: '#AAA',
        color: '#000',
    },
    keyboardArea: {
        height: 0,
        width: 0,
        zIndex: -100,
    },
});

export default styles