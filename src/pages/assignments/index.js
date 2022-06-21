import React, {useState} from 'react';
import {
  Dimensions,
  ImageBackground,
  SafeAreaView,
  Platform,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import DropDown from '../../components/dropDown';
import Header from '../../components/header';
import Input from '../../components/input';
import {COLORS} from '../../res/colors';
import styles from './styles';

const Assignments = props => {
  const {navigation, route} = props;
  const {width, height} = Dimensions.get('window');
  const lead = route.params.lead;
  const [assign, setAssign] = useState('');
  const [delegate, setDelegate] = useState('');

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
          centerText="Assignments"
          mainViewStyle={{top: 15}}
        />
      </ImageBackground>

      <View style={{width: width * 0.9}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}>
          <Text
            style={{
              fontSize: 12,
              fontWeight: '400',
              color: COLORS.black,
              top: 2,
            }}>
            Assigned to
          </Text>
          {lead.Request.staff_id ? (
            <Input
              viewStyle={{paddingBottom: 10, width: '75%'}}
              inputStyle={{width: '100%'}}
              value={lead.Staff.name}
              nonEditable={true}
            />
          ) : (
            <DropDown
              data={[1, 2, 3, 4]}
              placeholder="Assigned to"
              viewStyle={{paddingBottom: 10, width: '75%'}}
              buttonStyle={{width: '100%'}}
              onSelect={item => setAssign('assign', item)}
              selectedValue={assign}
            />
          )}
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}>
          <Text
            style={{
              fontSize: 12,
              fontWeight: '400',
              color: COLORS.black,
              top: 2,
            }}>
            Delegated to
          </Text>

          <DropDown
            data={[1, 2, 3, 4]}
            placeholder="Delegated to"
            viewStyle={{paddingBottom: 10, width: '75%'}}
            buttonStyle={{width: '100%'}}
            onSelect={item => setDelegate('delegate', item)}
            selectedValue={delegate}
          />
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}>
          <Text
            style={{
              fontSize: 12,
              fontWeight: '400',
              color: COLORS.black,
              top: 2,
            }}>
            Department
          </Text>

          <DropDown
            data={[1, 2, 3, 4]}
            placeholder="Department"
            viewStyle={{paddingBottom: 10, width: '75%'}}
            buttonStyle={{width: '100%'}}
            onSelect={item => setDelegate('delegate', item)}
            selectedValue={delegate}
          />
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}>
          <Text
            style={{
              fontSize: 12,
              fontWeight: '400',
              color: COLORS.black,
              top: 2,
            }}>
            Branch
          </Text>

          <DropDown
            data={[1, 2, 3, 4]}
            placeholder="Branch"
            viewStyle={{paddingBottom: 10, width: '75%'}}
            buttonStyle={{width: '100%'}}
            onSelect={item => setDelegate('delegate', item)}
            selectedValue={delegate}
          />
        </View>
      </View>

      <TouchableOpacity
        style={{
          backgroundColor: COLORS.darkBlue,
          paddingVertical: 10,
          paddingHorizontal: 20,
          borderRadius: 20,
          marginTop: height / 12,
        }}>
        <Text style={{color: 'white', fontSize: 12, fontWeight: '400'}}>
          Apply
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Assignments;
