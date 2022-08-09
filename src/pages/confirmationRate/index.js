import React, {useEffect, useState} from 'react';
import {
  Dimensions,
  SafeAreaView,
  Text,
  View,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import {connect} from 'react-redux';
import moment from 'moment';
import GetConfirmationRate from '../../apis/reports/getConfirmationRate';
import {COLORS} from '../../res/colors';
import styles from './styles';

const confirmationRate = props => {
  const {width, height} = Dimensions.get('window');
  const [loading, setLoading] = useState(true);
  const [viewHeight, setViewHeight] = useState();
  const [heights, setHeights] = useState([80]);
  const [data, setData] = useState(null);

  console.log(viewHeight, heights);

  useEffect(() => {
    loading == false ? setLoading(true) : null;

    GetConfirmationRate(
      props.systemUser?.id,
      props.systemUser?.AccessPermissions['Manage All Companies']._update,
      props.company.id,
      moment(props.startDate).format('YYYY-MM-DD'),
      moment(props.endDate).format('YYYY-MM-DD'),
      props.departments.id,
      props.systemUser?.token,
    )
      .then(response => {
        setData(response);
        props.setting('data', response);
        props.setting(
          'company',
          response?.companies?.filter(
            item => item.id == props.systemUser.company_id,
          )[0],
        );
        setLoading(false);
      })
      .catch(error => console.error('GetConfirmationRate Call', error));
  }, [props.filter]);

  const find_dimensions = layout => {
    const {height} = layout;
    setHeights([...heights, height]);
    setViewHeight(Math.max(...heights));
  };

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
            <View style={{width: width * 0.9, alignSelf: 'center'}}>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={data.results}
                contentContainerStyle={{
                  paddingBottom: height / 4,
                  width: width * 0.9,
                  alignSelf: 'center',
                }}
                renderItem={({item, index}) => {
                  const totalIncome =
                    parseFloat(item.default_currency_income) ?? 0.0;
                  const iRequests = item?.irequests ?? 0;
                  const iConfirmed = item?.iconfirmed ?? 0;
                  const eRequests = item?.erequests ?? 0;
                  const eConfirmed = item?.econfirmed ?? 0;
                  return (
                    <View
                      style={{
                        marginBottom: 15,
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
                          marginTop: 5,
                        }}>
                        Total Income{' '}
                        {totalIncome.toLocaleString('en-US', {
                          maximumFractionDigits: 2,
                        })}{' '}
                        EGP
                      </Text>

                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          paddingHorizontal: 2,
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
                              //height: viewHeight,
                            }}
                            // onLayout={event => {
                            //   find_dimensions(event.nativeEvent.layout);
                            // }}
                          >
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

                            <View style={{flexDirection: 'row', marginTop: 5}}>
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
                                  color: COLORS.blue,
                                  marginLeft: 5,
                                  width: '50%',
                                }}>
                                {iRequests}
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
                                  color: COLORS.blue,
                                  marginLeft: 5,
                                  width: '50%',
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
                              //height: viewHeight,
                            }}
                            // onLayout={event => {
                            //   find_dimensions(event.nativeEvent.layout);
                            // }}
                          >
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

                            <View style={{flexDirection: 'row', marginTop: 5}}>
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
                                  color: COLORS.green,
                                  marginLeft: 5,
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
                                }}>
                                Confirmed
                              </Text>

                              <Text
                                style={{
                                  fontSize: 12,
                                  fontWeight: '400',
                                  color: COLORS.green,
                                  marginLeft: 5,
                                }}>
                                {eConfirmed}
                              </Text>
                            </View>
                          </View>
                        </DropShadow>
                      </View>
                    </View>
                  );
                }}></FlatList>
            </View>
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
  //console.log(state, 'confirmation Rate');
  return {
    systemUser: state.authReducer?.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(confirmationRate);
