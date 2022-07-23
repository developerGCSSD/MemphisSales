import React, { useState } from 'react';
import {
    View,
    Text,
    Dimensions,
    SafeAreaView,
    ImageBackground,
    Platform,
    TextInput,
    Image
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Toast from 'react-native-toast-message';
import { connect } from 'react-redux';
import { decode } from 'html-entities';
import Header from '../../components/header';
import Input from '../../components/input';
import { COLORS } from '../../res/colors';
import styles from './styles';
import { SendWhatsAppMessage } from '../../apis/dashboard/WhatsApp';
import GeneratePaymentLink from '../../apis/dashboard/generatePaymentLink';
import Autolink from 'react-native-autolink';
import LoadingModal from '../../components/LoadingModal'
import AuthButton from '../../components/authButton'
import LoadableImage from '../../components/LoadableImage'
const WhatsAppMessage = props => {
    const { navigation, route } = props;
    const { width, height } = Dimensions.get('window');
    const request = route.params.lead;
    const messageDetails = route.params.message;
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [loadingModal, setLoadingModal] = useState(false);

    const initialErrors = {
        message: '',
    };
    const [errorsScheme, setErrorsScheme] = useState(initialErrors);

    const checkWhatsAppValidation = () => {
        if (message?.trim().length == 0) {
            setErrorsScheme({ ...errorsScheme, message: ['Message is required'] });
            return false;
        }

        else {
            setErrorsScheme(initialErrors);
            return true;
        }
    };

    const callSendWhatsAppMessage = () => {
        const { phone_code, phone } = request.Client;
        const clientPhoneNumber = `${phone_code}${phone}`;
        SendWhatsAppMessage(
            clientPhoneNumber,
            message,
            request.Request.id,
            props.systemUser.token,
        )
            .then(res => {
                console.log('WHATSAPP Res: ', res);
                Toast.show({
                    position: 'bottom',
                    bottomOffset: styles.toastOffset,
                    type: 'success',
                    text1: 'WhatsApp',
                    text2: `WhatsApp Message sent successfully ${decode('&#10004;')}`,
                });
                navigation.goBack();
                setLoading(false);
            })
            .catch(error => {

                Toast.show({
                    position: 'bottom',
                    bottomOffset: styles.toastOffset,
                    type: 'error',
                    text1: 'WhatsApp Message',
                    text2: error?.message,
                });

                setLoading(false);
                console.error('WHATSAPP Error: ', error);
            });
    };


    const handleSendMessage = () => {
        if (checkWhatsAppValidation()) {
            setLoading(true);
            callSendWhatsAppMessage();
        }
    };

    const generatePaymentLink = () => {
        setLoadingModal(true);
        GeneratePaymentLink(request.Request.id, props.systemUser.token)
            .then(link => {
                setMessage(`${message}${link}`);
                setLoadingModal(false);
            })
            .catch(error => {
                setLoadingModal(false);
                console.error('GeneratePaymentLinkCall', error);
            });
    }


    return (
        <SafeAreaView style={styles.mainView}>
            <ImageBackground
                style={{
                    marginBottom: height / 30,
                    height: Platform.OS == 'android' ? height / 10 : height / 11.5,
                }}
                source={require('../../../assets/images/rectangle.png')}>
                <Header
                    leftIcon
                    leftPress={() => navigation.goBack()}
                    centerText={messageDetails ? 'Show Message' : 'Send Message'}
                    mainViewStyle={{ top: 15 }}
                    rightImage={
                        messageDetails
                            ? messageDetails.isSalesMessage
                                ? null
                                : require('../../../assets/images/whiteReply.png')
                            : null
                    }
                    rightImageStyle={{ left: width / 13 }}
                    rightPress={() => {
                        navigation.navigate('WhatsAppMessage', { lead: request });
                    }}
                />
            </ImageBackground>

            <LoadingModal isVisible={loadingModal} />


            <KeyboardAwareScrollView
                style={styles.mainView}
                showsVerticalScrollIndicator={false}>

                <View style={styles.textInputView}>
                    <Text style={styles.text}>From</Text>

                    <Input
                        placeholder="From"
                        viewStyle={styles.inputView}
                        inputStyle={styles.input}
                        value={
                            messageDetails
                                ? messageDetails.isSalesMessage ? request.Staff.name : `${request.Client.phone_code}${request.Client.phone}`
                                : request.Staff.name
                        }
                        nonEditable={true}
                        selection={{ start: 0 }}
                    />
                </View>

                <View
                    style={{
                        ...styles.textInputView,
                        marginTop: 10,
                    }}>
                    <Text style={styles.text}>To</Text>

                    <Input
                        placeholder="To"
                        viewStyle={styles.inputView}
                        inputStyle={styles.input}
                        value={messageDetails
                            ? messageDetails.isSalesMessage ? `${request.Client.phone_code}${request.Client.phone}` : request.Staff.name
                            : `${request.Client.phone_code}${request.Client.phone}`}
                        nonEditable={true}
                    />


                </View>


                {messageDetails ?
                    (

                        messageDetails.messageType == 'text' ?

                            <View style={styles.messageView}>

                                <Text>{messageDetails.message}</Text>

                            </View>
                            :
                            messageDetails.messageType == 'image' ?


                                <LoadableImage
                                    url={messageDetails.message}
                                    imageStyle={styles.imageView}
                                />


                                : null

                    )
                    :
                    (
                        <View style={styles.sendMessageContainer}>

                            <Autolink
                                url={true}
                                linkStyle={styles.linkStyle}
                                stripPrefix={false}
                                text={message}
                                component={TextInput}
                                multiline={true}
                                placeholder="Enter your message"
                                textAlignVertical='top'
                                style={{
                                    ...styles.editorContainer, ...styles.whatsAppEditorContainer,
                                }}
                                onChangeText={async text => {
                                    setMessage(text);
                                    setErrorsScheme({ ...errorsScheme, message: '' });
                                    console.log(text);
                                }}
                            />




                            <View style={styles.sendMessageOptions}>
                                <Ionicons
                                    name="cash-outline"
                                    size={15}
                                    color={COLORS.grey1}
                                    onPress={generatePaymentLink}
                                />
                            </View>


                            {errorsScheme.message ? (
                                <Text style={{ ...styles.errorText, alignSelf: 'flex-start', }}>{errorsScheme.message}</Text>
                            ) : null}
                        </View>
                    )}

                {messageDetails ? null : (
                    <AuthButton
                        title="Send"
                        onPress={handleSendMessage}
                        loading={loading}
                        textStyle={styles.sendText}
                        buttonStyle={{ ...styles.sendOpacity, backgroundColor: loading ? COLORS.lightGrey1 : COLORS.blue, }}
                    />
                )}
            </KeyboardAwareScrollView>
        </SafeAreaView>
    );
};

const mapStateToProps = state => {
    return {
        systemUser: state.authReducer.systemUser?.data,
    };
};

export default connect(mapStateToProps, null)(WhatsAppMessage);
