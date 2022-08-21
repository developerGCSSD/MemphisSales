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
import { dropDownZIndex } from '../../components/dropdown/styles'
const Assignments = props => {
  const { navigation, route } = props;
  const { height } = Dimensions.get('window');
  const lead = route.params.lead;
  const staffID = lead?.Request?.staff_id;
  const [id, setID] = useState(0);
  const [assignmentData, setAssignmentData] = useState({});
  const [assignLoading, setAssignLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [assign, setAssign] = useState(lead.Staff.id);
  const [assignError, setAssignError] = useState(false);
  const [delegate, setDelegate] = useState(
    lead?.Request?.delegated_to
      ? parseInt(lead?.Request?.delegated_to)
      : lead?.Request?.delegated_to ?? 0,
  );
  const branchId = lead?.Request?.branch_id;
  const [branch, setBranch] = useState(branchId ?? 0);
  const [department, setDepartment] = useState(lead.Department.id);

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

        // console.log(operatorsData);
        // console.log(assign);
        // console.log(branch,data.branches);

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
            bottomOffset: height / 9,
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
        style={styles.imageBackground}
        source={require('../../../assets/images/rectangle.png')}>
        <Header
          leftIcon
          leftPress={() => navigation.goBack()}
          centerText={staffID == null ? 'Assignment' : 'Delegation'}
          mainViewStyle={{ top: 15 }}
        />
      </ImageBackground>

      {loading ? (
        <View style={styles.loadingView}>
          <ActivityIndicator
            style={styles.activityIndicator}
            color={COLORS.purple}
          />
        </View>
      ) : (
        <>
          <View style={styles.contentView}>
            <View
              style={{
                ...styles.view,
                ...dropDownZIndex(4000),
              }}>
              <Text style={styles.text}>Assigned to</Text>

              {lead?.Staff?.id ? (
                <Input
                  viewStyle={styles.inputView}
                  inputStyle={styles.input}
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
                  style={styles.dropdown}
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
                ...styles.view,
                ...dropDownZIndex(3000),
              }}>
              <Text style={styles.text}>Delegated to</Text>

              <Dropdown
                placeholder="Delegated to"
                open={id == 2}
                value={delegate}
                items={assignmentData.operator}
                onPress={() => (id == 2 ? setID(0) : setID(2))}
                setValue={setDelegate}
                multiple={false}
                style={styles.dropdown}
                zIndex={3000}
                zIndexInverse={2000}
              />
            </View>

            <View
              style={{
                ...styles.view,
                ...dropDownZIndex(2000),
              }}>
              <Text style={styles.text}>Department</Text>

              <Dropdown
                placeholder="Department"
                open={id == 3}
                value={department}
                items={assignmentData.departments}
                onPress={() => (id == 3 ? setID(0) : setID(3))}
                setValue={setDepartment}
                multiple={false}
                style={styles.dropdown}
                zIndex={2000}
                zIndexInverse={3000}
              />
            </View>

            <View
              style={{
                ...styles.view,
                ...dropDownZIndex(1000),
              }}>
              <Text style={styles.text}>Branch</Text>

              <Dropdown
                placeholder="Branch"
                open={id == 4}
                value={branch}
                items={assignmentData.branches}
                onPress={() => (id == 4 ? setID(0) : setID(4))}
                setValue={setBranch}
                multiple={false}
                style={styles.dropdown}
                zIndex={1000}
                zIndexInverse={4000}
              />
            </View>
          </View>

          <TouchableOpacity onPress={assignRequest} style={styles.opacity}>
            {assignLoading ? (
              <ActivityIndicator color={COLORS.purple} />
            ) : (
              <Text style={styles.opacityText}>Apply</Text>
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
