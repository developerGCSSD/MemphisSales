import React, {useEffect, useState} from 'react';
import {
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
import GetStatuses from '../../apis/data/getStatuses';
import GetLeadTypes from '../../apis/data/getLeadType';
import {COLORS} from '../../res/colors';
import Dropdown from '../dropdown';
import styles from './styles';

const Filter = props => {
  const {width, height} = Dimensions.get('window');
  const {
    RBSheetRef,
    setRef,
    status,
    filter,
    monthly,
    page,
    count,
    clearRequests,
    onApply,
  } = props;
  const [submitDay, setSubmitDay] = useState();
  const [submitDayOpen, setSubmitDayOpen] = useState(false);
  const [submitMonth, setSubmitMonth] = useState();
  const [submitMonthOpen, setSubmitMonthOpen] = useState(false);
  const [submitYear, setSubmitYear] = useState();
  const [submitYearOpen, setSubmitYearOpen] = useState(false);
  const [startDay, setStartDay] = useState();
  const [startDayOpen, setStartDayOpen] = useState(false);
  const [startMonth, setStartMonth] = useState();
  const [startMonthOpen, setStartMonthOpen] = useState(false);
  const [startYear, setStartYear] = useState();
  const [startYearOpen, setStartYearOpen] = useState(false);
  const [department, setDepartment] = useState();
  const [departmentOpen, setDepartmentOpen] = useState(false);
  const [source, setSource] = useState();
  const [sourceOpen, setSourceOpen] = useState(false);
  const [staff, setStaff] = useState();
  const [staffOpen, setStaffOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState();
  const [selectedStatusOpen, setSelectedStatusOpen] = useState(false);
  const [subSource, setSubSource] = useState();
  const [subSourceOpen, setSubSourceOpen] = useState(false);
  const [nationality, setNationality] = useState();
  const [nationalityOpen, setNationalityOpen] = useState(false);
  const [type, setType] = useState();
  const [typeOpen, setTypeOpen] = useState(false);
  const [overdue, setOverdue] = useState();
  const [overdueOpen, setOverdueOpen] = useState(false);

  const [data, setData] = useState({
    departments: null,
    sources: null,
    staff: null,
    statuses: null,
    subSources: null,
    nationalities: null,
    leadTypes: null,
    overdue: null,
  });

  console.log(overdue);

  const months = [
    {value: '0', label: 'Month'},
    {value: '01', label: 'January'},
    {value: '02', label: 'February'},
    {value: '03', label: 'March'},
    {value: '04', label: 'April'},
    {value: '05', label: 'May'},
    {value: '06', label: 'June'},
    {value: '07', label: 'July'},
    {value: '08', label: 'August'},
    {value: '09', label: 'September'},
    {value: '10', label: 'October'},
    {value: '11', label: 'November'},
    {value: '12', label: 'December'},
  ];

  useEffect(() => {
    if (filter == false) {
      setSubmitDay(0);
      setSubmitMonth(0);
      setSubmitYear(0);
      setStartDay(0);
      setStartMonth(0);
      setStartYear(0);
      setDepartment(0);
      setSource(0);
      setStaff(0);
      setSelectedStatus(0);
      setSubSource(0);
      setNationality(0);
      setType(0);
      setOverdue(0);
    }
  }, [filter]);

  useEffect(() => {
    const promise = status
      ? Promise.all([
          GetDepartments(props.systemUser.token),
          GetSources(props.systemUser.token),
          GetSubSources(props.systemUser.token),
          GetNationalities(props.systemUser.token),
          GetLeadTypes(props.systemUser.token),
          GetOverdueTypes(props.systemUser.token),
        ])
      : Promise.all([
          GetDepartments(props.systemUser.token),
          GetSources(props.systemUser.token),
          GetSubSources(props.systemUser.token),
          GetNationalities(props.systemUser.token),
          GetLeadTypes(props.systemUser.token),
          GetOverdueTypes(props.systemUser.token),
          GetStaff(
            props.systemUser.id,
            props.systemUser.company_id,
            props.systemUser.token,
          ),
          GetStatuses(props.systemUser.token),
        ]);
    promise.then(values => {
      let formatNationality = [];
      for (const property in values[3].countries) {
        formatNationality.push({
          value: property,
          label: values[3].countries[property],
        });
      }
      setData({
        departments:
          [
            {label: 'All Departments'},
            ...values[0].map(item => {
              return {label: item.name, value: item.id};
            }),
          ] ?? [],
        sources:
          [
            {label: 'All Sources'},
            ...values[1].map(item => {
              return {label: item.source, value: item.id};
            }),
          ] ?? [],
        subSources:
          [
            {label: 'All Sub Sources'},
            ...values[2].map(item => {
              return {label: item.source, value: item.id};
            }),
          ] ?? [],
        nationalities: [{label: 'All Countries'}, ...(formatNationality ?? [])],
        leadTypes: [
          {label: 'All Types'},
          ...values[4].map(item => {
            return {label: item.title, value: item.id};
          }),
        ],
        overdue:
          [
            {label: 'Overdue Status'},
            ...values[5].map(item => {
              return {label: item.title, value: item.key};
            }),
          ] ?? [],
        staff: status
          ? null
          : [
              {label: 'All Staff'},
              ...values[6].map(item => {
                return {label: item.name, value: item.id};
              }),
            ] ?? [],
        statuses: status
          ? null
          : [
              {label: 'All Statuses'},
              ...values[7].map(item => {
                return {label: item.name, value: item.id};
              }),
            ] ?? [],
      });
    });
  }, []);

  const generateArrayOfYears = () => {
    var max = new Date().getFullYear() + 1;
    var min = 2009;
    var years = [];

    for (var i = max; i >= min; i--) {
      years.push({value: i, label: i});
    }
    return years;
  };

  console.log(submitDay);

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
          {monthly == 0 ? (
            <>
              <Text style={styles.text}>Leads Submitted in</Text>

              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: 10,
                }}>
                <Dropdown
                  placeholder="Day"
                  open={submitDayOpen}
                  value={submitDay}
                  items={[
                    {label: 'Day'},
                    ...Array.from({length: 31}, (_, i) => {
                      return {label: i + 1, value: i + 1};
                    }),
                  ]}
                  setOpen={setSubmitDayOpen}
                  setValue={setSubmitDay}
                  multiple={false}
                  style={{
                    width: width / 4,
                  }}
                  zIndex={6000}
                  zIndexInverse={1000}
                />

                <Dropdown
                  placeholder="Month"
                  open={submitMonthOpen}
                  value={submitMonth}
                  items={months}
                  setOpen={setSubmitMonthOpen}
                  setValue={setSubmitMonth}
                  multiple={false}
                  style={{
                    width: width / 4,
                  }}
                  zIndex={6000}
                  zIndexInverse={1000}
                />

                <Dropdown
                  placeholder="Year"
                  open={submitYearOpen}
                  value={submitYear}
                  items={[{label: 'Year'}, ...generateArrayOfYears()]}
                  setOpen={setSubmitYearOpen}
                  setValue={setSubmitYear}
                  multiple={false}
                  style={{
                    width: width / 4,
                  }}
                  zIndex={6000}
                  zIndexInverse={1000}
                />
              </View>
            </>
          ) : null}

          <Text style={styles.text}>Leads Starting on</Text>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 10,
            }}>
            <Dropdown
              placeholder="Day"
              open={startDayOpen}
              value={startDay}
              items={[
                {label: 'Day'},
                ...Array.from({length: 31}, (_, i) => {
                  return {label: i + 1, value: i + 1};
                }),
              ]}
              setOpen={setStartDayOpen}
              setValue={setStartDay}
              multiple={false}
              style={{
                width: width / 4,
              }}
              zIndex={5000}
              zIndexInverse={2000}
            />

            <Dropdown
              placeholder="Month"
              open={startMonthOpen}
              value={startMonth}
              items={months}
              setOpen={setStartMonthOpen}
              setValue={setStartMonth}
              multiple={false}
              style={{
                width: width / 4,
              }}
              zIndex={5000}
              zIndexInverse={2000}
            />

            <Dropdown
              placeholder="Year"
              open={startYearOpen}
              value={startYear}
              items={[{label: 'Year'}, ...generateArrayOfYears()]}
              setOpen={setStartYearOpen}
              setValue={setStartYear}
              multiple={false}
              style={{
                width: width / 4,
              }}
              zIndex={5000}
              zIndexInverse={2000}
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
              <Text style={styles.text}>Source</Text>
              <Dropdown
                placeholder="All Sources"
                open={sourceOpen}
                value={source}
                items={data.sources}
                setOpen={setSourceOpen}
                setValue={setSource}
                multiple={false}
                style={{
                  width: width * 0.42,
                }}
                zIndex={4000}
                zIndexInverse={3000}
              />
            </View>

            <View>
              <Text style={styles.text}>Sub Source</Text>

              <Dropdown
                placeholder="All Sub Sources"
                open={subSourceOpen}
                value={subSource}
                items={data.subSources}
                setOpen={setSubSourceOpen}
                setValue={setSubSource}
                multiple={false}
                style={{
                  width: width * 0.42,
                }}
                zIndex={4000}
                zIndexInverse={3000}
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
            {!status ? (
              <View>
                <Text style={styles.text}>Staff</Text>

                <Dropdown
                  placeholder="All Staff"
                  open={staffOpen}
                  value={staff}
                  items={data.staff}
                  setOpen={setStaffOpen}
                  setValue={setStaff}
                  multiple={false}
                  style={{
                    width: width * 0.42,
                  }}
                  zIndex={3000}
                  zIndexInverse={4000}
                />
              </View>
            ) : (
              <View>
                <Text style={styles.text}>Overdue Status</Text>
                <Dropdown
                  placeholder="Overdue Status"
                  open={overdueOpen}
                  value={overdue}
                  items={data.overdue}
                  setOpen={setOverdueOpen}
                  setValue={setOverdue}
                  multiple={false}
                  style={{
                    width: width * 0.42,
                  }}
                  zIndex={3000}
                  zIndexInverse={4000}
                />
              </View>
            )}

            <View>
              <Text style={styles.text}>Department</Text>
              <Dropdown
                placeholder="All Departments"
                open={departmentOpen}
                value={department}
                items={data.departments}
                setOpen={setDepartmentOpen}
                setValue={setDepartment}
                multiple={false}
                style={{
                  width: width * 0.42,
                }}
                zIndex={3000}
                zIndexInverse={4000}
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
                placeholder="All Countries"
                open={nationalityOpen}
                value={nationality}
                items={data.nationalities}
                setOpen={setNationalityOpen}
                setValue={setNationality}
                multiple={false}
                style={{
                  width: width * 0.42,
                }}
                zIndex={2000}
                zIndexInverse={5000}
              />
            </View>

            <View>
              <Text style={styles.text}>Lead Type</Text>

              <Dropdown
                placeholder="All Types"
                open={typeOpen}
                value={type}
                items={data.leadTypes}
                setOpen={setTypeOpen}
                setValue={setType}
                multiple={false}
                style={{
                  width: width * 0.42,
                }}
                zIndex={2000}
                zIndexInverse={5000}
              />
            </View>
          </View>

          {!status ? (
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 5,
                marginBottom: 10,
              }}>
              {status ? null : (
                <>
                  <View>
                    <Text style={styles.text}>Status</Text>

                    <Dropdown
                      placeholder="Status"
                      open={selectedStatusOpen}
                      value={selectedStatus}
                      items={data.statuses}
                      setOpen={setSelectedStatusOpen}
                      setValue={setSelectedStatus}
                      multiple={false}
                      style={{
                        width: width * 0.42,
                      }}
                      zIndex={1000}
                      zIndexInverse={6000}
                    />
                  </View>
                </>
              )}

              <View>
                <Text style={styles.text}>Overdue Status</Text>

                <Dropdown
                  placeholder="Overdue Status"
                  open={overdueOpen}
                  value={overdue}
                  items={data.overdue}
                  setOpen={setOverdueOpen}
                  setValue={setOverdue}
                  multiple={false}
                  style={{
                    width: width * 0.42,
                  }}
                  zIndex={1000}
                  zIndexInverse={6000}
                />
              </View>
            </View>
          ) : null}

          <TouchableOpacity
            onPress={() => {
              onApply([
                staff && staff != 0 ? staff : props.systemUser.id,
                status ?? selectedStatus ?? 0,
                monthly,
                page,
                count,
                submitDay ?? 0,
                submitMonth ?? submitMonth,
                submitYear ?? submitYear,
                department ?? 0,
                nationality ?? 0,
                startDay ?? startDay,
                startMonth ?? 0,
                startYear ?? startYear,
                source ?? 0,
                subSource ?? 0,
                type ?? 0,
                overdue ?? 0,
              ]);
              RBSheetRef.close();
              clearRequests();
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
