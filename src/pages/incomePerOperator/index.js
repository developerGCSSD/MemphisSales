import React, {useEffect, useState} from 'react';
import {
  Dimensions,
  SafeAreaView,
  Text,
  View,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import {connect} from 'react-redux';
import moment from 'moment';
import GetOperatorIncome from '../../apis/reports/getOperatorIncome';
import {COLORS} from '../../res/colors';
import styles from './styles';

const incomePerOperator = props => {
  const {width, height} = Dimensions.get('window');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    loading == false ? setLoading(true) : null;

    GetOperatorIncome(
      props.systemUser?.id,
      props.systemUser?.AccessPermissions['Manage All Companies']._update,
      moment(props.startDate).format('YYYY-MM-DD'),
      moment(props.endDate).format('YYYY-MM-DD'),
      props.departments.id,
      props.systemUser?.token,
    )
      .then(response => {
        setData(response);
        props.setting('data', response);
        setLoading(false);
      })
      .catch(error => console.error('GetOperatorIncome Call', error));
  }, [props.filter]);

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
                height: height / 2,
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
