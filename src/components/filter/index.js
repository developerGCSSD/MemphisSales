import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Dimensions,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {connect} from 'react-redux';
import GetDepartments from '../../apis/data/getDepartments';
import GetSources from '../../apis/data/getSources';
import GetStaff from '../../apis/data/getStaff';
import GetSubSources from '../../apis/data/getSubSources';
import GetNationalities from '../../apis/data/getNationalities';
import GetOverdueTypes from '../../apis/data/getOverdueTypes';
import GetLeadTypes from '../../apis/data/getLeadType';
import {COLORS} from '../../res/colors';
import Dropdown from '../dropDown';
import styles from './styles';
import FilterRequests from '../../apis/dashboard/filterRequests';

const Filter = props => {
  const {width, height} = Dimensions.get('window');
  const {RBSheetRef, setRef, onApply} = props;
  const [submitDay, setSubmitDay] = useState();
  const [submitMonth, setSubmitMonth] = useState();
  const [submitYear, setSubmitYear] = useState();
  const [startDay, setStartDay] = useState();
  const [startMonth, setStartMonth] = useState();
  const [startYear, setStartYear] = useState();
  const [department, setDepartment] = useState();
  const [source, setSource] = useState();
  const [staff, setStaff] = useState();
  const [subSource, setSubSource] = useState();
  const [nationality, setNationality] = useState();
  const [type, setType] = useState();
  const [overdue, setOverdue] = useState();
  const [data, setData] = useState({
    departments: null,
    sources: null,
    staff: null,
    subSources: null,
    nationalities: null,
    leadTypes: null,
    overdue: null,
  });
  const monthes = [
    {key: '0', value: 'Month'},
    {key: '01', value: 'January'},
    {key: '02', value: 'February'},
    {key: '03', value: 'March'},
    {key: '04', value: 'April'},
    {key: '05', value: 'May'},
    {key: '06', value: 'June'},
    {key: '07', value: 'July'},
    {key: '08', value: 'August'},
    {key: '09', value: 'September'},
    {key: '10', value: 'October'},
    {key: '11', value: 'November'},
    {key: '12', value: 'December'},
  ];

  useEffect(() => {
    Promise.all([
      GetDepartments(props.systemUser.token),
      GetSources(props.systemUser.token),
      GetStaff(
        props.systemUser.id,
        props.systemUser.company_id,
        props.systemUser.token,
      ),
      GetSubSources(props.systemUser.token),
      GetNationalities(props.systemUser.token),
      GetLeadTypes(props.systemUser.token),
      GetOverdueTypes(props.systemUser.token),
    ]).then(values => {
      let formatNationality = [];
      for (const property in values[4].countries) {
        formatNationality.push({
          id: property,
          name: values[4].countries[property],
        });
      }
      setData({
        departments: [{name: 'All Departments', id: 0}, ...values[0]],
        sources: [{source: 'All Sources', id: 0}, ...values[1]],
        staff: [{name: 'All Staff', id: 0}, ...values[2]],
        subSources: [{source: 'All Sub Sources', id: 0}, ...values[3]],
        nationalities: [{name: 'All Countries', id: 0}, ...formatNationality],
        leadTypes: [{title: 'All Types', id: 0}, ...values[5]],

        overdue: [{title: 'Overdue Status', id: 0}, ...values[6]],
      });
    });
  }, []);

  const generateArrayOfYears = () => {
    var max = new Date().getFullYear() + 1;
    var min = 2009;
    var years = [];

    for (var i = max; i >= min; i--) {
      years.push(i);
    }
    return ['Year', ...years];
  };

  return (
    <RBSheet
      ref={ref => {
        setRef(ref);
      }}
      height={height / 1.2}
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
          <Text style={styles.text}>Leads Submitted in</Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 10,
            }}>
            <Dropdown
              placeholder={'Day'}
              data={['Day', ...Array.from({length: 31}, (_, i) => i + 1)]}
              viewStyle={{width: width / 5}}
              buttonStyle={{width: '100%'}}
              rowTextForSelection={item => item}
              onSelect={selectedItem => {
                setSubmitDay(selectedItem);
              }}
              selectedValue={submitDay}
            />

            <Dropdown
              placeholder={'Month'}
              data={monthes}
              viewStyle={{width: width / 3}}
              buttonStyle={{width: '100%'}}
              rowTextForSelection={item => item.value}
              onSelect={selectedItem => {
                setSubmitMonth(selectedItem);
              }}
              selectedValue={submitMonth?.value}
            />

            <Dropdown
              placeholder={'Year'}
              data={['Year', ...generateArrayOfYears()]}
              viewStyle={{width: width / 4}}
              buttonStyle={{width: '100%'}}
              rowTextForSelection={item => item}
              onSelect={selectedItem => {
                setSubmitYear(selectedItem);
              }}
              selectedValue={submitYear}
            />
          </View>

          <Text style={styles.text}>Leads Starting on</Text>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 10,
            }}>
            <Dropdown
              placeholder={'Day'}
              data={['Day', ...Array.from({length: 31}, (_, i) => i + 1)]}
              viewStyle={{width: width / 5}}
              buttonStyle={{width: '100%'}}
              rowTextForSelection={item => item}
              onSelect={selectedItem => {
                setStartDay(selectedItem);
              }}
              selectedValue={startDay}
            />

            <Dropdown
              placeholder={'Month'}
              data={monthes}
              viewStyle={{width: width / 3}}
              buttonStyle={{width: '100%'}}
              rowTextForSelection={item => item.value}
              onSelect={selectedItem => {
                setStartMonth(selectedItem);
              }}
              selectedValue={startMonth?.value}
            />

            <Dropdown
              placeholder={'Year'}
              data={['Year', ...generateArrayOfYears()]}
              viewStyle={{width: width / 4}}
              buttonStyle={{width: '100%'}}
              rowTextForSelection={item => item}
              onSelect={selectedItem => {
                setStartYear(selectedItem);
              }}
              selectedValue={startYear}
            />
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
              marginBottom: 10,
            }}>
            <View>
              <Text style={styles.text}>Department</Text>
              <Dropdown
                placeholder={'All Departments'}
                data={data.departments}
                viewStyle={{width: width * 0.42}}
                buttonStyle={{width: '100%'}}
                rowTextForSelection={item => item.name}
                onSelect={selectedItem => {
                  setDepartment(selectedItem);
                }}
                selectedValue={department?.name}
              />
            </View>

            <View>
              <Text style={styles.text}>Source</Text>
              <Dropdown
                placeholder={'All Sources'}
                data={data.sources}
                viewStyle={{width: width * 0.42}}
                buttonStyle={{width: '100%'}}
                rowTextForSelection={item => item.source}
                onSelect={selectedItem => {
                  setSource(selectedItem);
                }}
                selectedValue={source?.source}
              />
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
              marginBottom: 10,
            }}>
            <View>
              <Text style={styles.text}>Staff</Text>
              <Dropdown
                placeholder={'All Staff'}
                data={data.staff}
                viewStyle={{width: width * 0.42}}
                buttonStyle={{width: '100%'}}
                rowTextForSelection={item => item.name}
                onSelect={selectedItem => {
                  setStaff(selectedItem);
                }}
                selectedValue={staff?.name}
                style={{height: height / 3}}
              />
            </View>

            <View>
              <Text style={styles.text}>Sub Source</Text>
              <Dropdown
                placeholder={'All Sub Sources'}
                data={data.subSources}
                viewStyle={{width: width * 0.42}}
                buttonStyle={{width: '100%'}}
                rowTextForSelection={item => item.source}
                onSelect={selectedItem => {
                  setSubSource(selectedItem);
                }}
                selectedValue={subSource?.source}
                style={{height: height / 3}}
              />
            </View>
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
              marginBottom: 10,
            }}>
            <View>
              <Text style={styles.text}>Client Nationality</Text>
              <Dropdown
                placeholder={'All Countries'}
                data={data.nationalities}
                viewStyle={{width: width * 0.42}}
                buttonStyle={{width: '100%'}}
                rowTextForSelection={item => item.name}
                onSelect={selectedItem => {
                  setNationality(selectedItem);
                }}
                selectedValue={nationality?.name}
                style={{height: height / 3.8}}
              />
            </View>

            <View>
              <Text style={styles.text}>Lead Type</Text>
              <Dropdown
                placeholder={'All Types'}
                data={data.leadTypes}
                viewStyle={{width: width * 0.42}}
                buttonStyle={{width: '100%'}}
                rowTextForSelection={item => item.title}
                onSelect={selectedItem => {
                  setType(selectedItem);
                }}
                selectedValue={type?.title}
                style={{height: height / 3.8}}
              />
            </View>
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
              marginBottom: 10,
            }}>
            <View>
              <Text style={styles.text}>Overdue Status</Text>
              <Dropdown
                placeholder={'Overdue Status'}
                data={data.overdue}
                viewStyle={{width: width * 0.42}}
                buttonStyle={{width: '100%'}}
                rowTextForSelection={item => item.title}
                onSelect={selectedItem => {
                  setOverdue(selectedItem);
                }}
                selectedValue={overdue?.title}
                style={{height: height / 6}}
              />
            </View>
          </View>

          <TouchableOpacity
            onPress={() => {
              onApply([
                staff ? staff.id : props.systemUser.id,
                submitDay == 'Day' || !submitDay ? 0 : submitDay,
                submitMonth ? submitMonth.key : 0,
                submitYear == 'Year' || !submitYear ? 0 : submitYear,
                department ? department.id : 0,
                nationality ? nationality.id : 0,
                startDay == 'Day' || !startDay ? 0 : startDay,
                startMonth ? startMonth.key : 0,
                startYear == 'Year' || !startYear ? 0 : startYear,
                source ? source.id : 0,
                subSource ? subSource.id : 0,
                type ? type.id : 0,
                overdue ? overdue.id : 0,
                0,
              ]);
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
  //console.log(state, 'FILTER');
  return {
    systemUser: state.authReducer?.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(Filter);
