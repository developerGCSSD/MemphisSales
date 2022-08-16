import moment from 'moment';
import React, {useState} from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import RBSheet from 'react-native-raw-bottom-sheet';
import {connect} from 'react-redux';
import {COLORS} from '../../res/colors';
import Dropdown from '../dropdown';
import Input from '../input';
import styles from './styles';

const ReportFilter = props => {
  const {width, height} = Dimensions.get('window');
  const companyPermission =
    props.systemUser?.AccessPermissions['Manage All Companies']._update;
  const {RBSheetRef, setRef, response, data, Setting, type} = props;
  const [id, setID] = useState(0);
  const [startDatePickerVisible, setStartDatePickerVisibility] =
    useState(false);
  const [endDatePickerVisible, setEndDatePickerVisibility] = useState(false);
  const [departments, setDepartments] = useState([]);
  const [company, setCompany] = useState(props.systemUser.company_id ?? 0);
  const [staff, setStaff] = useState(0);
  const defaultCurrency = response?.currencies?.filter(
    item => item.name == response.abbrev,
  )[0]?.id;
  const [currency, setCurrency] = useState(defaultCurrency ?? 0);

  const hideStartDatePicker = () => {
    setStartDatePickerVisibility(false);
  };

  const hideEndDatePicker = () => {
    setEndDatePickerVisibility(false);
  };

  return (
    <RBSheet
      ref={ref => {
        setRef(ref);
      }}
      height={height / 1.15}
      closeOnDragDown={true}
      customStyles={{
        draggableIcon: styles.line,
      }}>
      <View style={styles.rbView}>
        <Text style={styles.header}>Filters</Text>

        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
          }}
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}>
          {companyPermission == 1 && type != 3 ? (
            <View>
              <Text style={styles.text}>Company</Text>

              <Dropdown
                placeholder="All Companies"
                open={id == 1}
                value={company}
                items={
                  response
                    ? [
                        {label: 'All Companies'},
                        ...response?.companies.map(item => {
                          return {label: item.name, value: item.id};
                        }),
                      ]
                    : []
                }
                onPress={() => (id == 1 ? setID(0) : setID(1))}
                setValue={setCompany}
                multiple={true}
                zIndex={4000}
                zIndexInverse={1000}
              />
            </View>
          ) : null}

          <View style={{marginTop: type == 3 ? 0 : 10}}>
            <Text style={styles.text}>Start Date</Text>

            <Input
              placeholder="Start Date"
              value={moment(data.startDate).format('DD-MM-YYYY')}
              viewStyle={styles.inputView}
              date
              onCalendarPress={() => {
                setStartDatePickerVisibility(true);
              }}
              inputStyle={styles.input}
            />

            <DateTimePickerModal
              display={Platform.OS === 'android' ? 'default' : 'inline'}
              isVisible={startDatePickerVisible}
              mode="date"
              onConfirm={date => {
                Setting('startDate', date);
                hideStartDatePicker();
              }}
              onCancel={hideStartDatePicker}
              date={
                new Date(new Date().getFullYear(), new Date().getMonth(), 1)
              }
              minimumDate={new Date(moment('01-01-2009', 'DD-MM-YYYY'))}
              maximumDate={
                new Date(
                  moment(`31-12-${new Date().getFullYear() + 1}`, 'DD-MM-YYYY'),
                )
              }
            />
          </View>

          <View style={{marginTop: 10}}>
            <Text style={styles.text}>End Date</Text>

            <Input
              placeholder="End Date"
              value={moment(data.endDate).format('DD-MM-YYYY')}
              viewStyle={styles.inputView}
              date
              onCalendarPress={() => {
                setEndDatePickerVisibility(true);
              }}
              inputStyle={styles.input}
            />

            <DateTimePickerModal
              display={Platform.OS === 'android' ? 'default' : 'inline'}
              isVisible={endDatePickerVisible}
              mode="date"
              onConfirm={date => {
                Setting('endDate', date);
                hideEndDatePicker();
              }}
              onCancel={hideEndDatePicker}
              date={
                new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0)
              }
              minimumDate={new Date(moment(data.startDate, 'DD-MM-YYYY'))}
              maximumDate={
                new Date(
                  moment(`31-12-${new Date().getFullYear() + 1}`, 'DD-MM-YYYY'),
                )
              }
            />
          </View>

          <View style={{marginTop: 10}}>
            <Text style={styles.text}>Department</Text>

            <Dropdown
              placeholder="All Departments"
              open={id == 2}
              value={departments}
              items={response?.departments.map(item => {
                return {label: item.name, value: item.id};
              })}
              onPress={() => (id == 2 ? setID(0) : setID(2))}
              setValue={setDepartments}
              multiple={true}
              zIndex={3000}
              zIndexInverse={2000}
            />
          </View>

          {type == 2 || type == 3 ? null : (
            <>
              <View style={{marginTop: 10}}>
                <Text style={styles.text}>Staff</Text>

                <Dropdown
                  placeholder="All Staff"
                  open={id == 3}
                  value={staff}
                  items={
                    response
                      ? [
                          {label: 'All Staff'},
                          ...response?.staffArray.map(item => {
                            return {label: item.name, value: item.id};
                          }),
                        ]
                      : []
                  }
                  onPress={() => (id == 3 ? setID(0) : setID(3))}
                  setValue={setStaff}
                  multiple={false}
                  zIndex={2000}
                  zIndexInverse={3000}
                />
              </View>

              <View style={{marginTop: 10}}>
                <Text style={styles.text}>Currency</Text>

                <Dropdown
                  placeholder="All Currencies"
                  open={id == 4}
                  value={currency}
                  items={
                    response
                      ? [
                          {label: 'All Currencies'},
                          ...response?.currencies.map(item => {
                            return {label: item.name, value: item.id};
                          }),
                        ]
                      : []
                  }
                  onPress={() => (id == 4 ? setID(0) : setID(4))}
                  setValue={setCurrency}
                  multiple={false}
                  zIndex={1000}
                  zIndexInverse={4000}
                />
              </View>
            </>
          )}

          <TouchableOpacity
            onPress={() => {
              Setting('filter', !data.filter);
              Setting('company', company ?? 0);
              Setting('departments', departments ?? 0);
              Setting('filterStaff', staff ?? 0);
              Setting('currency', currency ?? 0);
              RBSheetRef.close();
            }}
            style={{
              width: width * 0.9,
              height: 40,
              borderRadius: 10,
              alignItems: 'center',
              justifyContent: 'center',
              alignSelf: 'center',
              backgroundColor: COLORS.blue,
              position: 'absolute',
              bottom: height / 25,
            }}>
            <Text
              style={{color: COLORS.white, fontSize: 14, fontWeight: '500'}}>
              Apply
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </RBSheet>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'REPORT FILTER');
  return {
    systemUser: state.authReducer?.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(ReportFilter);
