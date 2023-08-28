import React, {useState} from 'react';
import {View, Text, Image, TouchableOpacity, Alert, Dimensions} from 'react-native';
import moment from 'moment';
import styles from './styles';
import {hideEmail} from '../../res/Methods';
import { TextInput } from 'react-native-gesture-handler';
import { COLORS } from '../../res/colors';
const {width, height} = Dimensions.get("window")
import EditClientPhoneNumber from '../../apis/client/editPhoneNumber'
const LeadDetailsCard = ({
  lead,
  status,
  statusColor,
  overdue,
  overdueColor,
  type,
  props,
  doFunction
}) => {
  const [number, setNumber] = useState({
    11: 1,
    12: 1,
    21: 1,
    22: 1,
    31: 1,
    32: 1,
    41: 1,
    42: 1,
    51: 1,
    52: 1,
    61: 1,
    62: 1,
  });
  const name = lead.Client.first_name || lead.Client.last_ne;
  console.log("lead",lead);
  const [clientPhoneNumber, setClienPhoneNumber] = useState(lead?.Client?.phone)
  const [canEditPhoneNumber, setCanEditPhoneNumber]= useState(false)
  const rowItem = (image, text, itemNum) => {
    return (
      <View style={styles.rowItemView}>
        {image == 'Status' || image == 'Overdue' ? (
          <View
            style={{
              ...styles.rowItemView2,
              backgroundColor:
                image == 'Status' ? statusColor ?? 'white' : overdueColor,
            }}></View>
        ) : (
          <Image style={styles.rowItemImage} source={image} />
        )}

        <Text
          numberOfLines={number[itemNum]}
          style={styles.rowItemText}
          onPress={() => {
            if (number[itemNum] == 0) {
              const obj = JSON.parse(JSON.stringify(number));
              obj[itemNum] = 1;
              setNumber(obj);
            } else {
              const obj = JSON.parse(JSON.stringify(number));
              obj[itemNum] = 0;
              setNumber(obj);
            }
          }}>
          {text}
        </Text>
      </View>
    );
  };

  const askToEditPhoneNumber = () => {
    Alert.alert(
      ('Memphis sales'),
      ('Are you sure you want to edit client phone number ?'),
      [
        {text: 'Yes',
         onPress: () => setCanEditPhoneNumber(true)
      },
        {
          text: 'No',
          onPress: () => console.log('No Pressed'),
          style: 'cancel',
        },
      ],
      {cancelable: false},
    );
  };

  const Row = (rowNum, image1, text1, image2, text2) => (
    <View style={styles.rowView}>
      {rowItem(image1, text1, rowNum + '1')}
      {rowItem(image2, text2, rowNum + '2')}
    </View>
  );
  return (
    <View style={styles.mainView}>
      <View style={styles.view}>
        <Text style={styles.header}>Client Details</Text>

        {Row(
          1,
          require('../../../assets/images/user.png'),
          lead.Client.name
            ? lead.Client.name
            : name
            ? `${lead.Client.first_name ?? ''} ${lead.Client.last_name ?? ''}`
            : hideEmail(lead.Client?.email),
          require('../../../assets/images/calendar.png'),
          moment(new Date(lead?.Request?.arrival_date))?.format('DD MMMM, Y'),
        )}
        <View style={{marginVertical:10, flexDirection:"row", alignItems:"center",right:2}}>
            <Image 
              style={{...styles.rowItemImage,width:12,height:12}} 
              source={ require('../../../assets/images/iphone.png')} 
            />
            <TextInput
              // editable={canEditPhoneNumber}
              keyboardType='phone-pad'
              style={{marginTop:10, fontSize:12, width:width*0.28,marginRight:8}}
              placeholder='Client Phone Number'
              value={clientPhoneNumber}
              onChangeText={(val) => {
                console.log("val after changeTesx",val);
                setClienPhoneNumber(val)
              }}
            />
            {/* {canEditPhoneNumber? */}
            <TouchableOpacity
              onPress={
                () => EditClientPhoneNumber(lead?.Client?.id,clientPhoneNumber,props.systemUser.token).then((res)=>{
                    console.log("res after editing client phone number",res);
                    setCanEditPhoneNumber(!canEditPhoneNumber)
                    doFunction()
                }).catch((err)=>{
                  Alert.alert("An error occured please try again.")
                  console.error("err while editing client phone number",err);
                })
              }
              style={{
              right:0,
              right:0,
              top:2
          }}>
              <Image 
                style={{...styles.rowItemImage,width:14,height:14}} 
                source={ require('../../../assets/images/check-mark.png')} 
            />
          </TouchableOpacity>
          {/* :
          <TouchableOpacity
              onPress={askToEditPhoneNumber}
              style={{
              right:0,
              top:2
            }}>
              <Image 
                style={{...styles.rowItemImage,width:14,height:14}} 
                source={ require('../../../assets/images/editing.png')} 
            />
          </TouchableOpacity>
        }  */}
        </View>
      </View>

      <View style={styles.view}>
        <Text style={styles.header}>Lead Details</Text>

        {Row(
          2,
          require('../../../assets/images/tag.png'),
          lead.Department.name,
          require('../../../assets/images/world.png'),
          lead.Source.source,
        )}

        {lead?.OperationFile?.file_no &&
        (type == 1 || type == 400 || type == 500)
          ? Row(
              3,
              require('../../../assets/images/report.png'),
              lead.Client?.Country?.nationality,
              require('../../../assets/images/check.png'),
              lead.OperationFile.file_no,
            )
          : Row(
              3,
              require('../../../assets/images/report.png'),
              lead.Client?.Country?.nationality,
            )}
      </View>

      <View style={styles.view}>
        <Text style={styles.header}>Activity</Text>

        {Row(
          4,
          require('../../../assets/images/user.png'),
          lead.Staff.name,
          require('../../../assets/images/time.png'),
          moment(lead?.Request?.last_message_time)?.fromNow(),
        )}
      </View>

      <View style={{marginBottom: 10}}>
        <Text style={styles.header}>Submitted on</Text>

        {Row(
          5,
          require('../../../assets/images/calendar.png'),
          moment(lead?.Request?.created)?.format('DD MMMM, Y'),
          require('../../../assets/images/time.png'),
          moment(lead?.Request?.created)?.format('hh:mm A'),
        )}
      </View>

      <View style={styles.view}>
        <Text style={styles.header}>Status</Text>

        {Row(6, 'Status', status, 'Overdue', overdue)}
      </View>
    </View>
  );
};

export default LeadDetailsCard;
