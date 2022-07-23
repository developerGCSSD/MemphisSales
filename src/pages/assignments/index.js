import React, {useEffect, useState} from 'react';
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
import {decode} from 'html-entities';
import {connect} from 'react-redux';
import GetAssignmentsData from '../../apis/assignments/getAssignmentsData';
import Assign from '../../apis/assignments/assign';
import DropDown from '../../components/dropDown';
import Header from '../../components/header';
import Input from '../../components/input';
import {COLORS} from '../../res/colors';
import styles from './styles';

const Assignments = props => {
  const {navigation, route} = props;
  const {width, height} = Dimensions.get('window');
  const lead = route.params.lead;
  const type = route.params.type;
  const [assignmentData, setAssignmentData] = useState({});
  const [assignLoading, setAssignLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [assign, setAssign] = useState({
    id: lead.Staff.id,
    title: lead.Staff.name,
  });
  const [delegate, setDelegate] = useState('');
  const [branch, setBranch] = useState('');
  const [department, setDepartment] = useState({
    id: lead.Department.id,
    title: lead.Department.name,
  });

  useEffect(() => {
    !loading ? setLoading(true) : null;
    GetAssignmentsData(department?.id, props.systemUser.token)
      .then(data => {
        let operatorsData = [];
        for (const property in data.operators) {
          operatorsData.push({id: property, title: data.operators[property]});
        }
        let branchesData = [];
        for (const property in data.branches) {
          branchesData.push({id: property, title: data.branches[property]});
        }
        let departmentsData = [];
        for (const property in data.departments) {
          departmentsData.push({
            id: property,
            title: data.departments[property],
          });
        }

        setAssignmentData({
          operator: operatorsData,
          branches: branchesData,
          departments: departmentsData,
        });

        const delegateName = lead.Request.delegated_to
          ? operatorsData.filter(
              item => item.id == parseInt(lead.Request.delegated_to),
            )[0]?.title
          : null;

        setDelegate({
          title: delegateName,
          id: lead.Request.delegated_to
            ? parseInt(lead.Request.delegated_to)
            : lead.Request.delegated_to,
        });

        const branchName = lead.Request.branch_id
          ? branchesData.filter(
              item => item.id == parseInt(lead.Request.branch_id),
            )[0]?.title
          : null;

        setBranch({
          title: type ? branchName : lead.Branch.name,
          id: type
            ? lead.Request.branch_id
              ? parseInt(lead.Request.branch_id)
              : lead.Request.branch_id
            : lead.Branch.id
            ? parseInt(lead.Branch.id)
            : lead.Branch.id,
        });

        setLoading(false);
      })
      .catch(error =>
        console.error('GetAssignmentsData', error, error.response),
      );
  }, [department]);

  const assignRequest = () => {
    setAssignLoading(true);
    Assign(
      props.systemUser.id,
      assign.id,
      delegate.id,
      department.id,
      branch.id,
      lead.Request.id,
      props.systemUser.token,
    )
      .then(() => {
        Toast.show({
          position: 'bottom',
          bottomOffset: Platform.OS == 'android' ? height / 9 : height / 6.5,
          type: 'success',
          text1:
            type == 40 || lead.Request.staff_id == null
              ? 'Assignment'
              : 'Delegation',
          text2:
            type == 40 || lead.Request.staff_id == null
              ? `Request have been assigned successfully ${decode('&#10004;')}`
              : `Request have been delegated successfully ${decode(
                  '&#10004;',
                )}`,
        });
        type == 40 || lead.Request.staff_id == null
          ? navigation.navigate('DashboardStack', {screen: 'Dashboard'})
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
          centerText={
            type == 40 || lead.Request.staff_id == null
              ? 'Assignment'
              : 'Delegation'
          }
          mainViewStyle={{top: 15}}
        />
      </ImageBackground>

      {loading ? (
        <View style={{justifyContent: 'center'}}>
          <ActivityIndicator
            style={{marginTop: height / 3.5}}
            color={COLORS.purple}
          />
        </View>
      ) : (
        <>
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
              {assign.id ? (
                <Input
                  viewStyle={{paddingBottom: 10, width: '75%'}}
                  inputStyle={{width: '100%'}}
                  value={assign.title}
                  nonEditable={true}
                />
              ) : (
                <DropDown
                  data={assignmentData.operator}
                  placeholder="Assigned to"
                  viewStyle={{paddingBottom: 10, width: '75%'}}
                  buttonStyle={{width: '100%'}}
                  rowTextForSelection={item => item.title}
                  onSelect={selectedItem => {
                    setAssign(selectedItem);
                  }}
                  selectedValue={assign.title}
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
                data={assignmentData.operator}
                placeholder="Delegated to"
                viewStyle={{paddingBottom: 10, width: '75%'}}
                buttonStyle={{width: '100%'}}
                rowTextForSelection={item => item.title}
                onSelect={selectedItem => {
                  setDelegate(selectedItem);
                }}
                selectedValue={delegate.title}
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
                data={assignmentData.departments}
                placeholder="Department"
                viewStyle={{paddingBottom: 10, width: '75%'}}
                buttonStyle={{width: '100%'}}
                rowTextForSelection={item => item.title}
                onSelect={selectedItem => {
                  setDepartment(selectedItem);
                }}
                selectedValue={department.title}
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
                data={assignmentData.branches}
                placeholder="Branch"
                viewStyle={{paddingBottom: 10, width: '75%'}}
                buttonStyle={{width: '100%'}}
                rowTextForSelection={item => item.title}
                onSelect={selectedItem => {
                  setBranch(selectedItem);
                }}
                selectedValue={branch.title}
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
            }}>
            {assignLoading ? (
              <ActivityIndicator color={COLORS.purple} />
            ) : (
              <Text style={{color: 'white', fontSize: 12, fontWeight: '400'}}>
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
