import React from 'react';
import {
  Dimensions,
  ImageBackground,
  SafeAreaView,
  Platform,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import {connect} from 'react-redux';
import Header from '../../components/header';
import {COLORS} from '../../res/colors';
import styles from './styles';

const Reports = props => {
  const {navigation, route} = props;
  const {width, height} = Dimensions.get('window');
  const salesManagerReports =
    props.systemUser?.AccessPermissions['Sales Manager Reports']._read;
  const leadsManger =
    props.systemUser?.AccessPermissions['Leads Manager']._read;
  const leadsInbox = props.systemUser?.AccessPermissions['Leads Inbox']._create;

  const data = [
    {
      header: 'Sales KPI',
      description: `Sales KPIGeneral sales KPI's. Example: Confirmation Rate, Total Leads Revenue, Total Operations Revenue, Avg. Confirmation Replies, etc ...`,
      onPress: () => navigation.navigate('salesKPI'),
      permissions:
        salesManagerReports == 1 || leadsManger == 1 || leadsInbox == 1,
    },
    {
      header: 'Leads Confirmation Rate',
      description: `Sales Leads Confirmation Rate. The percentage of confirmed leads per salesperson for the leads submitted in a specific period with its total consolidated revenue`,
      onPress: () => navigation.navigate('confirmationRate'),
      permissions: salesManagerReports == 1,
    },
    {
      header: `Tour Operator's Income`,
      description: `Revenue per salesperson for the Sales Lead that arrived in a specific period (Based on the Arrival Date of the operation)`,
      onPress: () => navigation.navigate('incomePerOperator'),
      permissions: salesManagerReports == 1,
    },
  ];

  data.map(item => console.log(item.permissions));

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
          centerText="Reports"
          mainViewStyle={{top: 15}}
        />
      </ImageBackground>

      <FlatList
        data={data}
        renderItem={({item}) => {
          return item.permissions == true ? (
            <TouchableOpacity
              onPress={item.onPress}
              style={{
                width: width * 0.9,
                alignSelf: 'center',
                justifyContent: 'center',
                padding: 10,
                borderRadius: 3,
                marginBottom: 15,
                borderWidth: 1,
                borderColor: COLORS.lightGrey2,
              }}>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '500',
                  color: COLORS.purple,
                  textDecorationLine: 'underline',
                }}>
                {item.header}
              </Text>

              <Text
                numberOfLines={3}
                style={{
                  fontSize: 12,
                  fontWeight: '400',
                  color: COLORS.black,
                  marginTop: 5,
                }}>
                {item.description}
              </Text>
            </TouchableOpacity>
          ) : null;
        }}></FlatList>
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'ASSIGNMENTS');
  return {
    systemUser: state.authReducer?.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(Reports);
