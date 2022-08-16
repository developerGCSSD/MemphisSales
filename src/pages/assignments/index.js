import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  ImageBackground,
  SafeAreaView,
  Platform,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import Toast from 'react-native-toast-message';
import { connect } from 'react-redux';
import GetAssignmentsData from '../../apis/assignments/getAssignmentsData';
import Assign from '../../apis/assignments/assign';
import Dropdown from '../../components/dropdown';
import Header from '../../components/header';
import Input from '../../components/input';
import { COLORS } from '../../res/colors';
import styles from './styles';

const Assignments = props => {
  const { navigation, route } = props;
  const { width, height } = Dimensions.get('window');
  const lead = route.params.lead;
  const staffID = lead?.Request?.staff_id;
  const [id, setID] = useState(0);
  const [assignmentData, setAssignmentData] = useState({});
  const [assignLoading, setAssignLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [assign, setAssign] = useState(lead.Staff.id);
  const [assignOpen, setAssignOpen] = useState(false);
  const [assignError, setAssignError] = useState(false);
  const [delegate, setDelegate] = useState(
    lead?.Request?.delegated_to
      ? parseInt(lead?.Request?.delegated_to)
      : lead?.Request?.delegated_to ?? 0,
  );
  const [delegateOpen, setDelegateOpen] = useState(false);
  const [branch, setBranch] = useState(
    lead?.Request?.branch_id
      ? parseInt(lead?.Request?.branch_id)
      : lead?.Request?.branch_id ?? 0,
  );
  const [branchOpen, setBranchOpen] = useState(false);
  const [department, setDepartment] = useState(lead.Department.id);
  const [departmentOpen, setDepartmentOpen] = useState(false);

  useEffect(() => {
    !loading ? setLoading(true) : null;

    GetAssignmentsData(department, props.systemUser.token)
      .then(data => {
        let operatorsData = [];
        for (const property in data.operators) {
          operatorsData.push({
            value: property,
            label: data.operators[property],
          });
        }
        let branchesData = [];
        for (const property in data.branches) {
          branchesData.push({ value: property, label: data.branches[property] });
        }
        let departmentsData = [];
        for (const property in data.departments) {
          departmentsData.push({
            value: property,
            label: data.departments[property],
          });
        }

        setAssignmentData({
          operator: operatorsData,
          branches: branchesData,
          departments: departmentsData,
        });

        setLoading(false);
      })
      .catch(error =>
        console.error('GetAssignmentsData', error, error.response),
      );
  }, [department]);

  // console.log(assignmentData.departments, department);
  // console.log(assignmentData.branches, branch);

  const assignRequest = () => {
    if (assign) {
      setAssignLoading(true);
      Assign(
        props.systemUser.id,
        assign,
        delegate,
        department,
        branch,
        lead?.Request?.id,
        props.systemUser.token,
      )
        .then(() => {
          Toast.show({
            position: 'bottom',
            bottomOffset: Platform.OS == 'android' ? height / 9 : height / 6.5,
            type: 'success',
            text1: staffID == null ? 'Assignment' : 'Delegation',
            text2:
              staffID == null
                ? `Request have been assigned successfully`
                : `Request have been delegated successfully`,
          });
          staffID == null
            ? navigation.navigate('DashboardStack', { screen: 'Dashboard' })
            : navigation.goBack();
          setAssignLoading(false);
        })
        .catch(error => {
          console.error(
            'ASSIGN REQUEST',
            error,
            error?.response,
            error.response?.data,
          );
          setAssignLoading(false);
        });
    } else {
      setAssignError(true);
    }
  };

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
          centerText={staffID == null ? 'Assignment' : 'Delegation'}
          mainViewStyle={{ top: 15 }}
        />
      </ImageBackground>

      {loading ? (
        <View style={{ justifyContent: 'center' }}>
          <ActivityIndicator
            style={{ marginTop: height / 3.5 }}
            color={COLORS.purple}
          />
        </View>
      ) : (
        <>
          <View style={{ width: width * 0.9 }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
                zIndex: 4000,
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
              {lead?.Staff?.id ? (
                <Input
                  viewStyle={{ paddingBottom: 10, width: '75%' }}
                  inputStyle={{ width: '100%' }}
                  value={
                    assignmentData?.operator?.filter(
                      item => item.value == assign,
                    )[0]?.label
                  }
                  nonEditable={true}
                />
              ) : (
                <Dropdown
                  placeholder="Assigned to"
                  open={id == 1}
                  value={assign}
                  items={assignmentData.operator}
                  onPress={() => (id == 1 ? setID(0) : setID(1))}
                  setValue={setAssign}
                  multiple={false}
                  style={{
                    width: '75%',
                  }}
                  zIndex={4000}
                  zIndexInverse={1000}
                  onSelectItem={() => setAssignError(false)}
                />
              )}
            </View>

            {assignError ? (
              <Text style={styles.errorText}>Assigned to is Required</Text>
            ) : null}

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
                zIndex: 3000,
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

              <Dropdown
                placeholder="Delegated to"
                open={id == 2}
                value={delegate}
                items={assignmentData.operator}
                onPress={() => (id == 2 ? setID(0) : setID(2))}
                setValue={setDelegate}
                multiple={false}
                style={{
                  width: '75%',
                }}
                zIndex={3000}
                zIndexInverse={2000}
              />
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
                zIndex: 2000,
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

              <Dropdown
                placeholder="Department"
                open={id == 3}
                value={department}
                items={assignmentData.departments}
                onPress={() => (id == 3 ? setID(0) : setID(3))}
                setValue={setDepartment}
                multiple={false}
                style={{
                  width: '75%',
                }}
                zIndex={2000}
                zIndexInverse={3000}
              />
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
                zIndex: 1000,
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

              <Dropdown
                placeholder="Branch"
                open={id == 4}
                value={branch}
                items={assignmentData.branches}
                onPress={() => (id == 4 ? setID(0) : setID(4))}
                setValue={setBranch}
                multiple={false}
                style={{
                  width: '75%',
                }}
                zIndex={1000}
                zIndexInverse={4000}
              />
            </View>
          </View>
          <TouchableOpacity
            onPress={assignRequest}
            style={{
              minWidth: 70,
              backgroundColor: COLORS.darkBlue,
              paddingVertical: 10,
              paddingHorizontal: 20,
              borderRadius: 20,
              marginTop: height / 20,
              zIndex: -1
            }}>
            {assignLoading ? (
              <ActivityIndicator color={COLORS.purple} />
            ) : (
              <Text style={{ color: 'white', fontSize: 12, fontWeight: '400' }}>
                Apply
              </Text>
            )}
          </TouchableOpacity>
        </>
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

export default connect(mapStateToProps, null)(Assignments);
