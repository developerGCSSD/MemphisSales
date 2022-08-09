import React, {createRef, useState} from 'react';
import {
  Dimensions,
  ImageBackground,
  SafeAreaView,
  Platform,
  Text,
  TouchableOpacity,
  FlatList,
  View,
} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import {connect} from 'react-redux';
import Header from '../../components/header';
import ReportFilter from '../../components/reportFilter';
import {COLORS} from '../../res/colors';
import ConfirmationRate from '../confirmationRate';
import IncomePerOperator from '../incomePerOperator';
import SalesKPI from '../salesKPI';
import styles from './styles';

const Reports = props => {
  const {navigation, route} = props;
  const {width, height} = Dimensions.get('window');
  const [type, setType] = useState(1);
  let [RBSheetRef, setRBSheetRef] = useState(createRef());
  const [filter, setFilter] = useState(false);
  const [data, setData] = useState(null);
  const [company, setCompany] = useState({id: props.systemUser.company_id});
  const [startDate, setStartDate] = useState(
    new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  );
  const [endDate, setEndDate] = useState(
    new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0),
  );
  const [departments, setDepartments] = useState({id: 0});
  const [filterStaff, setFilterStaff] = useState({id: 0});
  const [currency, setCurrency] = useState({id: 0});
  const salesManagerReports =
    props.systemUser?.AccessPermissions['Sales Manager Reports']._read;
  const leadsManger =
    props.systemUser?.AccessPermissions['Leads Manager']._read;
  const leadsInbox = props.systemUser?.AccessPermissions['Leads Inbox']._create;

  const renderData = [
    {
      type: 1,
      header: 'Sales\nKPI',
      onPress: () => {
        if (type != 1) setType(1);
      },
      permissions:
        salesManagerReports == 1 || leadsManger == 1 || leadsInbox == 1,
    },
    {
      type: 2,
      header: 'Confirmation\nRate',
      onPress: () => {
        if (type != 2) setType(2);
      },
      permissions: salesManagerReports == 1,
    },
    {
      type: 3,
      header: `Operator's\nIncome`,
      onPress: () => {
        if (type != 3) setType(3);
      },
      permissions: salesManagerReports == 1,
    },
  ];

  const Setting = (name, value) => {
    name == 'startDate'
      ? setStartDate(value)
      : name == 'endDate'
      ? setEndDate(value)
      : name == 'company'
      ? setCompany(value)
      : name == 'departments'
      ? setDepartments(value)
      : name == 'filterStaff'
      ? setFilterStaff(value)
      : name == 'currency'
      ? setCurrency(value)
      : name == 'filter'
      ? setFilter(value)
      : name == 'data'
      ? setData(value)
      : null;
  };

  const clearData = () => {
    setCompany({id: props.systemUser.company_id});
    setStartDate(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
    setEndDate(
      new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0),
    );
    setDepartments({id: 0});
    setFilterStaff({id: 0});
    setCurrency({id: 0});
    setData(null);
  };
  return (
    <SafeAreaView style={styles.mainView}>
      <ReportFilter
        RBSheetRef={RBSheetRef}
        setRef={val => setRBSheetRef(val)}
        response={data}
        Setting={Setting}
        data={{
          company: company,
          startDate: startDate,
          endDate: endDate,
          departments: departments,
          filterStaff: filterStaff,
          currency: currency,
          filter: filter,
        }}
        type={type}
      />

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
          rightImage={
            data ? require('../../../assets/images/filter.png') : null
          }
          rightViewStyle={{
            left: width / 15,
          }}
          rightPress={() => {
            data ? RBSheetRef.open() : null;
          }}
        />
      </ImageBackground>

      <FlatList
        data={renderData}
        horizontal
        style={{alignSelf: 'center', flexGrow: 0}}
        contentContainerStyle={{
          width: width * 0.95,
          justifyContent: 'space-between',
          paddingHorizontal: 2,
        }}
        renderItem={({item}) => {
          return (
            <DropShadow
              style={{
                shadowColor: COLORS.darkBlack,
                shadowOffset: {width: 1, height: 1},
                shadowOpacity: 0.2,
                shadowRadius: 1.2,
                width: width / 3.4,
              }}>
              <TouchableOpacity
                onPress={() => {
                  item.onPress();
                  clearData();
                }}
                disabled={item.permissions == false}
                style={{
                  height: height / 15,
                  width: '100%',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 5,
                  borderRadius: 3,
                  marginBottom: 15,
                  backgroundColor: type == item.type ? COLORS.white : '#F5F5F5',
                }}>
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '400',
                    textAlign: 'center',
                    color:
                      item.permissions == false
                        ? 'rgba(0,0,0,0.2)'
                        : type == item.type
                        ? COLORS.blue
                        : COLORS.black,
                  }}>
                  {item.header}
                </Text>
              </TouchableOpacity>
            </DropShadow>
          );
        }}></FlatList>

      {type == 1 ? (
        <SalesKPI
          company={company}
          startDate={startDate}
          endDate={endDate}
          departments={departments}
          filter={filter}
          currency={currency}
          filterStaff={filterStaff}
          setting={Setting}
        />
      ) : type == 2 ? (
        <ConfirmationRate
          company={company}
          startDate={startDate}
          endDate={endDate}
          departments={departments}
          filter={filter}
          setting={Setting}
        />
      ) : (
        <IncomePerOperator
          company={company}
          startDate={startDate}
          endDate={endDate}
          departments={departments}
          filter={filter}
          setting={Setting}
        />
      )}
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
