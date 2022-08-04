import React, { createRef, useEffect, useState } from 'react';
import {
  Dimensions,
  ImageBackground,
  SafeAreaView,
  Platform,
  Text,
  View,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import { connect } from 'react-redux';
import moment from 'moment';
import GetConfirmationRate from '../../apis/reports/getConfirmationRate';
import Header from '../../components/header';
import ReportFilter from '../../components/reportFilter';
import { COLORS } from '../../res/colors';
import styles from './styles';

const confirmationRate = props => {
  const { navigation } = props;
  const { width, height } = Dimensions.get('window');
  let [RBSheetRef, setRBSheetRef] = useState(createRef());
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(false);
  const [company, setCompany] = useState({ id: props.systemUser.company_id });
  const [startDate, setStartDate] = useState(
    new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  );
  const [endDate, setEndDate] = useState(
    new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0),
  );
  const [departments, setDepartments] = useState({ id: 0 });
  const [data, setData] = useState(null);

  useEffect(() => {
    loading == false ? setLoading(true) : null;

    GetConfirmationRate(
      props.systemUser?.id,
      props.systemUser?.AccessPermissions['Manage All Companies']._update,
      company.id,
      moment(startDate).format('YYYY-MM-DD'),
      moment(endDate).format('YYYY-MM-DD'),
      departments.id,
      props.systemUser?.token,
    )
      .then(response => {
        setData(response);
        setCompany(
          response?.companies?.filter(
            item => item.id == props.systemUser.company_id,
          )[0],
        );
        setLoading(false);
      })
      .catch(error => console.error('GetConfirmationRate Call', error));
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
          filter: filter,
        }}
        confirmationRate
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
          centerText="Leads Confirmation Rate"
          centerViewStyle={{ width: '50%', right: width / 15 }}
          mainViewStyle={{ top: 15 }}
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
            style={{ marginTop: height / 3.5 }}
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
            <View style={{ width: width * 0.9, alignSelf: 'center' }}>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={data.results}
                contentContainerStyle={{
                  paddingBottom: height / 4,
                  width: width * 0.9,
                  alignSelf: 'center',
                }}
                renderItem={({ item }) => {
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
                            shadowOffset: { width: 1, height: 1 },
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

                              <View style={{ flexDirection: 'row' }}>
                                <View>
                                  <View style={{ alignItems: 'flex-start' }}>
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
                            shadowOffset: { width: 1, height: 1 },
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

                              <View style={{ flexDirection: 'row' }}>
                                <View>
                                  <View style={{ alignItems: 'flex-start' }}>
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
                    </View>
                  );
                }}></FlatList>
            </View>
          ) : (
            <View
              style={{
                height: height / 1.5,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text
                style={{ fontSize: 12, color: COLORS.purple, fontWeight: '500' }}>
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
