import moment from 'moment';
import React, {useEffect, useState} from 'react';
import {
  Dimensions,
  SafeAreaView,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import {connect} from 'react-redux';
import GetSalesKPI from '../../apis/reports/getSalesKPI';
import {COLORS} from '../../res/colors';
import styles from './styles';

const salesKPI = props => {
  const {width, height} = Dimensions.get('window');
  const [loading, setLoading] = useState(true);
  const [viewHeight, setViewHeight] = useState();
  const [data, setData] = useState(null);
  const [heights, setHeights] = useState([80]);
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
<<<<<<< HEAD
      props.company.id,
      moment(props.startDate).format('YYYY-MM-DD'),
      moment(props.endDate).format('YYYY-MM-DD'),
      props.departments.id,
      props.filterStaff.id,
      props.currency.id,
=======
      props.company,
      moment(props.startDate).format('YYYY-MM-DD'),
      moment(props.endDate).format('YYYY-MM-DD'),
      props.departments,
      props.filterStaff,
      props.currency,
>>>>>>> master
      props.systemUser?.token,
    )
      .then(response => {
        setData(response);
        props.setting('data', response);
        props.setting(
          'company',
          response?.companies?.filter(
<<<<<<< HEAD
            item => item.id == props.systemUser.company_id,
          )[0],
=======
            item => item == props.systemUser.company_id,
          )[0]?.id ?? 0,
>>>>>>> master
        );
        props.setting(
          'currency',
          response?.currencies?.filter(item => item.name == response.abbrev)[0],
<<<<<<< HEAD
        );
        setLoading(false);
        console.log(response.info.summary.creplies[0]['0'].average);
=======
        )?.id ?? 0;
        setLoading(false);
>>>>>>> master
      })
      .catch(error => console.error('GetSalesKPI Call', error));
  }, [props.filter]);

  const find_dimensions = layout => {
    const {height} = layout;
    setHeights([...heights, height]);
    setViewHeight(Math.max(...heights));
  };

<<<<<<< HEAD
  console.log(viewHeight, heights);

=======
>>>>>>> master
  return (
    <SafeAreaView style={styles.mainView}>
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

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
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
                  height: viewHeight,
                }}
                onLayout={event => {
                  find_dimensions(event.nativeEvent.layout);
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
                      color: COLORS.blue,
                    }}>
                    Internal
                  </Text>

                  <View
                    style={{
                      flexDirection: 'row',
                    }}>
                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: '400',
                        color: COLORS.black,
                      }}>
                      C/A
                    </Text>

                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: '400',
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

                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: 5,
                  }}>
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '400',
                      color: COLORS.black,
                    }}>
                    Arrived
                  </Text>

                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '400',
                      color: COLORS.blue,
                      marginLeft: 5,
                    }}>
                    {iRequests}
                  </Text>
                </View>

                <View
                  style={{
                    marginTop: 5,
                    flexDirection: 'row',
                  }}>
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '400',
                      color: COLORS.black,
                    }}>
                    Confirmed
                  </Text>

                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '400',
                      color: COLORS.blue,
                      marginLeft: 5,
                    }}>
                    {iConfirmed}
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
                  width: width / 2.3,
                  padding: 10,
                  marginTop: 10,
                  height: viewHeight,
                }}
                onLayout={event => {
                  find_dimensions(event.nativeEvent.layout);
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
                      color: COLORS.green,
                    }}>
                    External
                  </Text>

                  <View
                    style={{
                      flexDirection: 'row',
                    }}>
                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: '400',
                        color: COLORS.black,
                      }}>
                      C/A
                    </Text>

                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: '400',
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

                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: 5,
                  }}>
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '400',
                      color: COLORS.black,
                      width: '50%',
                    }}>
                    Arrived
                  </Text>

                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '400',
                      color: COLORS.green,
                      marginLeft: 5,
                      width: '50%',
                    }}>
                    {eRequests}
                  </Text>
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: 5,
                  }}>
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '400',
                      color: COLORS.black,
                      width: '50%',
                    }}>
                    Confirmed
                  </Text>

                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '400',
                      color: COLORS.green,
                      marginLeft: 5,
                      width: '50%',
                    }}>
                    {eConfirmed}
                  </Text>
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
                  justifyContent: 'space-between',
                  borderRadius: 5,
                  backgroundColor: COLORS.white,
                  width: width / 2.3,
                  padding: 10,
                  marginTop: 10,
                  height: viewHeight,
                }}
                onLayout={event => {
                  find_dimensions(event.nativeEvent.layout);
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
                  height: viewHeight,
                  justifyContent: 'space-between',
                }}
                onLayout={event => {
                  find_dimensions(event.nativeEvent.layout);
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
                  marginTop: 5,
                  height: viewHeight,
                  justifyContent: 'space-between',
                }}
                onLayout={event => {
                  find_dimensions(event.nativeEvent.layout);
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
                  marginTop: 5,
                  height: viewHeight,
                  justifyContent: 'space-between',
                }}
                onLayout={event => {
                  find_dimensions(event.nativeEvent.layout);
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
