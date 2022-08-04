import moment from 'moment';
import React, {useState} from 'react';
import {
  Dimensions,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import RBSheet from 'react-native-raw-bottom-sheet';
import {connect} from 'react-redux';
import {COLORS} from '../../res/colors';
import Dropdown from '../dropDown';
import Input from '../input';
import styles from './styles';

const ReportFilter = props => {
  const {width, height} = Dimensions.get('window');
  const {
    RBSheetRef,
    setRef,
    response,
    data,
    Setting,
    companyPermission,
    confirmationRate,
    operatorIncome,
  } = props;
  const [startDatePickerVisible, setStartDatePickerVisibility] =
    useState(false);
  const [endDatePickerVisible, setEndDatePickerVisibility] = useState(false);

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
          {companyPermission == 1 && !operatorIncome ? (
            <View>
              <Text style={styles.text}>Company</Text>

              <Dropdown
                placeholder={'All Companies'}
                data={response?.companies}
                viewStyle={{width: width * 0.9, marginTop: 5}}
                buttonStyle={{width: '100%'}}
                rowTextForSelection={item => item.name}
                onSelect={selectedItem => {
                  Setting('company', selectedItem);
                }}
                selectedValue={data?.company.name}
              />
            </View>
          ) : null}

          <View style={{marginTop: operatorIncome ? 0 : 10}}>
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
              placeholder={'All Departments'}
              data={response?.departments}
              viewStyle={{width: width * 0.9, marginTop: 5}}
              buttonStyle={{width: '100%'}}
              rowTextForSelection={item => item.name}
              onSelect={selectedItem => {
                Setting('departments', selectedItem);
              }}
              selectedValue={data?.departments.name}
            />
          </View>

          {confirmationRate || operatorIncome ? null : (
            <>
              <View style={{marginTop: 10}}>
                <Text style={styles.text}>Staff</Text>

                <Dropdown
                  placeholder={'All Staff'}
                  data={response?.staffArray}
                  viewStyle={{width: width * 0.9, marginTop: 5}}
                  buttonStyle={{width: '100%'}}
                  rowTextForSelection={item => item.name}
                  onSelect={selectedItem => {
                    Setting('filterStaff', selectedItem);
                  }}
                  selectedValue={data?.filterStaff.name}
                  style={{height: height / 2.8}}
                />
              </View>

              <View style={{marginTop: 10}}>
                <Text style={styles.text}>Currency</Text>

                <Dropdown
                  placeholder={'All Currencies'}
                  data={response?.currencies}
                  viewStyle={{width: width * 0.9, marginTop: 5}}
                  buttonStyle={{width: '100%'}}
                  rowTextForSelection={item => item.name}
                  onSelect={selectedItem => {
                    Setting('currency', selectedItem);
                  }}
                  selectedValue={data?.currency.name}
                  style={{height: height / 3.8}}
                />
              </View>
            </>
          )}

          <TouchableOpacity
            onPress={() => {
              Setting('filter', !data.filter);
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
