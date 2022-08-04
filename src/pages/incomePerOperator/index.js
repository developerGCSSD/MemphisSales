import React, {createRef, useEffect, useState} from 'react';
import {
  Dimensions,
  ImageBackground,
  SafeAreaView,
  Platform,
  Text,
  View,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import {connect} from 'react-redux';
import moment from 'moment';
import GetOperatorIncome from '../../apis/reports/getOperatorIncome';
import Header from '../../components/header';
import ReportFilter from '../../components/reportFilter';
import {COLORS} from '../../res/colors';
import styles from './styles';

const incomePerOperator = props => {
  const {navigation} = props;
  const {width, height} = Dimensions.get('window');
  let [RBSheetRef, setRBSheetRef] = useState(createRef());
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(false);
  const [startDate, setStartDate] = useState(
    new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  );
  const [endDate, setEndDate] = useState(
    new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0),
  );
  const [departments, setDepartments] = useState({id: 0});
  const [data, setData] = useState(null);

  useEffect(() => {
    loading == false ? setLoading(true) : null;

    GetOperatorIncome(
      props.systemUser?.id,
      props.systemUser?.AccessPermissions['Manage All Companies']._update,
      moment(startDate).format('YYYY-MM-DD'),
      moment(endDate).format('YYYY-MM-DD'),
      departments.id,
      props.systemUser?.token,
    )
      .then(response => {
        setData(response);

        setLoading(false);
      })
      .catch(error => console.error('GetOperatorIncome Call', error));
  }, [filter]);

  const Setting = (name, value) => {
    name == 'startDate'
      ? setStartDate(value)
      : name == 'endDate'
      ? setEndDate(value)
      : name == 'departments'
      ? setDepartments(value)
      : name == 'filter'
      ? setFilter(value)
      : null;
  };

  return (
    <SafeAreaView style={styles.mainView}>
      <ReportFilter
        companyPermission={
          props.systemUser?.AccessPermissions['Manage All Companies']._update
        }
        RBSheetRef={RBSheetRef}
        setRef={val => setRBSheetRef(val)}
        response={data}
        Setting={Setting}
        data={{
          startDate: startDate,
          endDate: endDate,
          departments: departments,
          filter: filter,
        }}
        operatorIncome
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
          centerText="Income Per Operator"
          centerViewStyle={{width: '50%', right: width / 15}}
          mainViewStyle={{top: 15}}
          rightImage={
            data != null ? require('../../../assets/images/filter.png') : null
          }
          rightViewStyle={{
            right: width / 10,
          }}
          rightPress={() => {
            data != null ? RBSheetRef.open() : null;
          }}
        />
      </ImageBackground>

      {loading ? (
        <View>
          <ActivityIndicator
            style={{marginTop: height / 3.5}}
            color={COLORS.purple}
          />
        </View>
      ) : (
        <>
          <View
            style={{
              flexDirection: 'row',
              marginBottom: 5,
              width: width * 0.9,
              alignSelf: 'center',
            }}>
            <Text
              style={{
                fontSize: 12,
                fontWeight: '400',
                color: COLORS.black,
                marginBottom: 10,
              }}>
              Period From:{' '}
            </Text>

            <Text
              style={{
                fontSize: 12,
                fontWeight: '500',
                color: COLORS.purple,
                marginBottom: 10,
              }}>
              {data.start_date}{' '}
            </Text>

            <Text
              style={{
                fontSize: 12,
                fontWeight: '400',
                color: COLORS.black,
                marginBottom: 10,
              }}>
              To:{' '}
            </Text>

            <Text
              style={{
                fontSize: 12,
                fontWeight: '500',
                color: COLORS.purple,
                marginBottom: 10,
              }}>
              {data.end_date}
            </Text>
          </View>

          {data?.results.length > 0 ? (
            <FlatList
              data={data?.results}
              contentContainerStyle={{
                paddingBottom: height / 4.3,
              }}
              renderItem={({item}) => {
                const EUR = item['EUR']?.income ?? 0.0;
                const USD = item['USD']?.income ?? 0.0;
                const EGP = item['EGP']?.income ?? 0.0;
                const GBP = item['GBP']?.income ?? 0.0;
                const total = item?.total_default ?? 0.0;

                return (
                  <View
                    style={{
                      width: width * 0.9,
                      alignSelf: 'center',
                      marginBottom: 5,
                    }}>
                    <DropShadow
                      style={{
                        shadowColor: COLORS.darkBlack,
                        shadowOffset: {width: 1, height: 1},
                        shadowOpacity: 0.2,
                        shadowRadius: 2,
                      }}>
                      <View
                        style={{
                          borderRadius: 10,
                          backgroundColor: COLORS.white,
                          width: width * 0.9,
                          paddingVertical: 10,
                          paddingHorizontal: 10,
                          marginTop: 10,
                        }}>
                        <Text
                          style={{
                            fontSize: 12,
                            fontWeight: '500',
                            color: COLORS.purple,
                          }}>
                          {item.name}
                        </Text>

                        <Text
                          style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: COLORS.black,
                          }}>
                          {`Confirmed Files ${item.files}`}
                        </Text>

                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                          }}>
                          <DropShadow
                            style={{
                              shadowColor: COLORS.darkBlack,
                              shadowOffset: {width: 1, height: 1},
                              shadowOpacity: 0.2,
                              shadowRadius: 2,
                            }}>
                            <View
                              style={{
                                borderRadius: 5,
                                backgroundColor: COLORS.white,
                                width: width * 0.4,
                                padding: 10,
                                marginTop: 10,
                              }}>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                }}>
                                <Text
                                  style={{
                                    fontSize: 12,
                                    fontWeight: '500',
                                    color: COLORS.black,
                                  }}>
                                  EUR
                                </Text>

                                <Text
                                  style={{
                                    fontSize: 12,
                                    fontWeight: '500',
                                    color: COLORS.blue,
                                  }}>
                                  {EUR.toLocaleString('en-US', {
                                    maximumFractionDigits: 2,
                                  }) ?? 0.0}
                                </Text>
                              </View>
                            </View>
                          </DropShadow>

                          <DropShadow
                            style={{
                              shadowColor: COLORS.darkBlack,
                              shadowOffset: {width: 1, height: 1},
                              shadowOpacity: 0.2,
                              shadowRadius: 2,
                            }}>
                            <View
                              style={{
                                borderRadius: 5,
                                backgroundColor: COLORS.white,
                                width: width * 0.4,
                                padding: 10,
                                marginTop: 10,
                              }}>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                }}>
                                <Text
                                  style={{
                                    fontSize: 12,
                                    fontWeight: '500',
                                    color: COLORS.black,
                                  }}>
                                  USD
                                </Text>

                                <Text
                                  style={{
                                    fontSize: 12,
                                    fontWeight: '500',
                                    color: COLORS.green,
                                  }}>
                                  {USD.toLocaleString('en-US', {
                                    maximumFractionDigits: 2,
                                  }) ?? 0.0}
                                </Text>
                              </View>
                            </View>
                          </DropShadow>
                        </View>

                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                          }}>
                          <DropShadow
                            style={{
                              shadowColor: COLORS.darkBlack,
                              shadowOffset: {width: 1, height: 1},
                              shadowOpacity: 0.2,
                              shadowRadius: 2,
                            }}>
                            <View
                              style={{
                                borderRadius: 5,
                                backgroundColor: COLORS.white,
                                width: width * 0.4,
                                padding: 10,
                                marginTop: 10,
                              }}>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                }}>
                                <Text
                                  style={{
                                    fontSize: 12,
                                    fontWeight: '500',
                                    color: COLORS.black,
                                  }}>
                                  EGP
                                </Text>

                                <Text
                                  style={{
                                    fontSize: 12,
                                    fontWeight: '500',
                                    color: COLORS.purple,
                                  }}>
                                  {EGP.toLocaleString('en-US', {
                                    maximumFractionDigits: 2,
                                  }) ?? 0.0}
                                </Text>
                              </View>
                            </View>
                          </DropShadow>

                          <DropShadow
                            style={{
                              shadowColor: COLORS.darkBlack,
                              shadowOffset: {width: 1, height: 1},
                              shadowOpacity: 0.2,
                              shadowRadius: 2,
                            }}>
                            <View
                              style={{
                                borderRadius: 5,
                                backgroundColor: COLORS.white,
                                width: width * 0.4,
                                padding: 10,
                                marginTop: 10,
                              }}>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                }}>
                                <Text
                                  style={{
                                    fontSize: 12,
                                    fontWeight: '500',
                                    color: COLORS.black,
                                  }}>
                                  GBP
                                </Text>

                                <Text
                                  style={{
                                    fontSize: 12,
                                    fontWeight: '500',
                                    color: COLORS.orange,
                                  }}>
                                  {GBP.toLocaleString('en-US', {
                                    maximumFractionDigits: 2,
                                  }) ?? 0.0}
                                </Text>
                              </View>
                            </View>
                          </DropShadow>
                        </View>

                        <Text
                          style={{
                            alignSelf: 'flex-end',
                            marginTop: 15,
                            fontSize: 12,
                            fontWeight: '500',
                            color: COLORS.black,
                          }}>
                          Total{' '}
                          <Text
                            style={{
                              fontSize: 12,
                              fontWeight: '400',
                              color: COLORS.red,
                            }}>
                            {total.toLocaleString('en-US', {
                              maximumFractionDigits: 2,
                            }) ?? 0.0}{' '}
                            EGP
                          </Text>
                        </Text>
                      </View>
                    </DropShadow>
                  </View>
                );
              }}></FlatList>
          ) : (
            <View
              style={{
                height: height / 1.5,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text
                style={{fontSize: 12, color: COLORS.purple, fontWeight: '500'}}>
                No content found
              </Text>
            </View>
          )}
        </>
      )}
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'incomePerOperator');
  return {
    systemUser: state.authReducer?.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(incomePerOperator);
