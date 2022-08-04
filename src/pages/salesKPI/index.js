import moment from 'moment';
import React, {createRef, useEffect, useState} from 'react';
import {
  Dimensions,
  ImageBackground,
  SafeAreaView,
  Platform,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import {connect} from 'react-redux';
import GetSalesKPI from '../../apis/reports/getSalesKPI';
import Header from '../../components/header';
import ReportFilter from '../../components/reportFilter';
import {COLORS} from '../../res/colors';
import styles from './styles';

const salesKPI = props => {
  const {navigation} = props;
  const {width, height} = Dimensions.get('window');
  let [RBSheetRef, setRBSheetRef] = useState(createRef());
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(false);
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
  const [data, setData] = useState(null);
  const totalIncome = data?.info?.summary?.total_request_income ?? 0.0;
  const iRequests = data?.info?.summary?.irequests ?? 0;
  const iConfirmed = data?.info?.summary?.iconfirmed ?? 0;
  const eRequests = data?.info?.summary?.erequests ?? 0;
  const eConfirmed = data?.info?.summary?.econfirmed ?? 0;
  const responseTime = data?.timeRes?.time ?? 0.0;

  useEffect(() => {
    loading == false ? setLoading(true) : null;

    GetSalesKPI(
      props.systemUser?.id,
      props.systemUser?.AccessPermissions['Manage All Companies']._update,
      props.systemUser?.AccessPermissions['Sales Manager Reports']._read,
      company.id,
      moment(startDate).format('YYYY-MM-DD'),
      moment(endDate).format('YYYY-MM-DD'),
      departments.id,
      filterStaff.id,
      currency.id,
      props.systemUser?.token,
    )
      .then(response => {
        setData(response);
        setCompany(
          response?.companies?.filter(
            item => item.id == props.systemUser.company_id,
          )[0],
        );
        setCurrency(
          response?.currencies?.filter(item => item.name == response.abbrev)[0],
        );
        setLoading(false);
        console.log(response.info.summary.creplies[0]['0'].average);
      })
      .catch(error => console.error('GetSalesKPI Call', error));
  }, [filter]);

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
          company: company,
          startDate: startDate,
          endDate: endDate,
          departments: departments,
          filterStaff: filterStaff,
          currency: currency,
          filter: filter,
        }}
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
          centerText="Sales KPI"
          mainViewStyle={{top: 15}}
          rightImage={
            data != null ? require('../../../assets/images/filter.png') : null
          }
          rightViewStyle={{
            left: width / 15,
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
        <View style={{width: width * 0.9, alignSelf: 'center'}}>
          <View style={{flexDirection: 'row', marginBottom: 5}}>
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
              {data.startDate}{' '}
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
              {data.endDate}
            </Text>
          </View>

          <Text style={{fontSize: 12, fontWeight: '500', color: COLORS.purple}}>
            Requests KPI
          </Text>

          <Text
            style={{
              fontSize: 12,
              fontWeight: '400',
              color: COLORS.black,
              marginTop: 5,
            }}>
            {`Total Period Requests' Income ${totalIncome.toLocaleString(
              'en-US',
              {
                maximumFractionDigits: 2,
              },
            )} ${data.abbrev}`}
          </Text>

          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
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
                  width: width / 2.3,
                  padding: 10,
                  marginTop: 10,
                }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '400',
                    color: COLORS.black,
                  }}>
                  Internal
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginTop: height / 15,
                      }}>
                      <Text
                        style={{
                          fontSize: 16,
                          fontWeight: '500',
                          color: COLORS.blue,
                          marginLeft: 5,
                        }}>
                        {(
                          (iConfirmed / iRequests
                            ? iConfirmed / iRequests
                            : 0.0) * 100
                        ).toFixed(2)}
                        %
                      </Text>
                    </View>
                  </View>

                  <View style={{flexDirection: 'row'}}>
                    <View>
                      <View style={{alignItems: 'flex-start'}}>
                        <Text
                          style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: COLORS.blue,
                          }}>
                          {iRequests}
                        </Text>

                        <Text
                          style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: COLORS.black,
                          }}>
                          Arrived
                        </Text>
                      </View>

                      <View
                        style={{
                          marginTop: height / 15,
                          alignItems: 'flex-start',
                        }}>
                        <Text
                          style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: COLORS.blue,
                          }}>
                          {iConfirmed}
                        </Text>
                        <Text
                          style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: COLORS.black,
                          }}>
                          Confirmed
                        </Text>
                      </View>
                    </View>

                    <View
                      style={{
                        height: height / 6.5,
                        backgroundColor: COLORS.lightGrey1,
                        width: 5,
                        alignItems: 'flex-end',
                        justifyContent: 'flex-end',
                        marginLeft: 5,
                      }}>
                      <View
                        style={{
                          height: `${(
                            (iConfirmed / iRequests
                              ? iConfirmed / iRequests
                              : 0.0) * 100
                          ).toFixed(2)}%`,
                          backgroundColor: COLORS.blue,
                          width: 5,
                          marginLeft: 5,
                        }}></View>
                    </View>
                  </View>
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
                  width: width / 2.3,
                  padding: 10,
                  marginTop: 10,
                }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '400',
                    color: COLORS.black,
                  }}>
                  External
                </Text>

                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginTop: height / 15,
                      }}>
                      <Text
                        style={{
                          fontSize: 16,
                          fontWeight: '500',
                          color: COLORS.green,
                          marginLeft: 5,
                        }}>
                        {(
                          (eConfirmed / eRequests
                            ? eConfirmed / eRequests
                            : 0.0) * 100
                        ).toFixed(2)}
                        %
                      </Text>
                    </View>
                  </View>

                  <View style={{flexDirection: 'row'}}>
                    <View>
                      <View style={{alignItems: 'flex-start'}}>
                        <Text
                          style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: COLORS.green,
                          }}>
                          {eRequests}
                        </Text>
                        <Text
                          style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: COLORS.black,
                          }}>
                          Arrived
                        </Text>
                      </View>

                      <View
                        style={{
                          marginTop: height / 15,
                          alignItems: 'flex-start',
                        }}>
                        <Text
                          style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: COLORS.green,
                          }}>
                          {eConfirmed}
                        </Text>
                        <Text
                          style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: COLORS.black,
                          }}>
                          Confirmed
                        </Text>
                      </View>
                    </View>

                    <View
                      style={{
                        height: height / 6.5,
                        backgroundColor: COLORS.lightGrey1,
                        width: 5,
                        alignItems: 'flex-end',
                        justifyContent: 'flex-end',
                        marginLeft: 5,
                      }}>
                      <View
                        style={{
                          height: `${(
                            (eConfirmed / eRequests
                              ? eConfirmed / eRequests
                              : 0.0) * 100
                          ).toFixed(2)}%`,
                          backgroundColor: COLORS.green,
                          width: 5,
                          marginLeft: 5,
                        }}></View>
                    </View>
                  </View>
                </View>
              </View>
            </DropShadow>
          </View>

          <Text
            style={{
              fontSize: 12,
              fontWeight: '500',
              color: COLORS.purple,
              marginTop: 20,
            }}>
            Average Values​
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
                  width: width / 2.3,
                  padding: 10,
                  marginTop: 10,
                }}>
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '400',
                    color: COLORS.black,
                  }}>
                  Avg reply​
                </Text>

                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '400',
                    color: COLORS.blue,
                    marginTop: 20,
                    textAlign: 'right',
                  }}>
                  {parseInt(
                    data?.info?.summary?.creplies[0]['0']?.average ?? 0,
                  ).toFixed(1)}{' '}
                  Replies
                </Text>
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
                  width: width / 2.3,
                  padding: 10,
                  marginTop: 10,
                }}>
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '400',
                    color: COLORS.black,
                  }}>
                  Avg response time​
                </Text>

                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '400',
                    color: COLORS.orange,
                    marginTop: 20,
                    textAlign: 'right',
                  }}>
                  {responseTime.toFixed(1)}
                </Text>
              </View>
            </DropShadow>
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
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
                  width: width / 2.3,
                  padding: 10,
                  marginTop: 10,
                }}>
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '400',
                    color: COLORS.black,
                  }}>
                  Avg confirmation rate
                </Text>

                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '400',
                    color: COLORS.purple,
                    marginTop: 20,
                    textAlign: 'right',
                  }}>
                  {((iConfirmed + eConfirmed) / (iRequests + eRequests)
                    ? (iConfirmed + eConfirmed) / (iRequests + eRequests)
                    : 0.0 * 100
                  )?.toFixed(2)}
                  %
                </Text>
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
                  width: width / 2.3,
                  padding: 10,
                  marginTop: 10,
                }}>
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '400',
                    color: COLORS.black,
                  }}>
                  Avg Income per request​
                </Text>

                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '400',
                    color: COLORS.green,
                    marginTop: 20,
                    textAlign: 'right',
                  }}>
                  {(totalIncome / (iConfirmed + eConfirmed)
                    ? totalIncome / (iConfirmed + eConfirmed)
                    : 0.0 * 100
                  ).toLocaleString('en-US', {
                    maximumFractionDigits: 2,
                  })}{' '}
                  {data.abbrev}
                </Text>
              </View>
            </DropShadow>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  //console.log(state, 'KPI');
  return {
    systemUser: state.authReducer?.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(salesKPI);
