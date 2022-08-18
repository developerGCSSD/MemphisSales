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
import OperatorIncomeItem from '../../components/operatorIncomeItem.js';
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
      props.departments,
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
            style={styles.activityIndicator}
            color={COLORS.purple}
          />
        </View>
      ) : (
        <>
          <View style={styles.dateView}>
            <Text style={styles.dateText}>Period From: </Text>

            <Text style={styles.dateBoldText}>{data.start_date} </Text>

            <Text style={styles.dateText}>To: </Text>

            <Text style={styles.dateBoldText}>{data.end_date}</Text>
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
                  <View style={styles.flatListView}>
                    <DropShadow
                      style={{
                        shadowColor: COLORS.darkBlack,
                        shadowOffset: {width: 1, height: 1},
                        shadowOpacity: 0.2,
                        shadowRadius: 2,
                      }}>
                      <View style={styles.dropShadowView}>
                        <Text style={styles.staffName}>{item.name}</Text>

                        <Text style={styles.confirmedFiles}>
                          {`Confirmed Files ${item.files}`}
                        </Text>

                        <View style={styles.itemsView}>
                          <OperatorIncomeItem
                            color={COLORS.blue}
                            currencyName="EUR"
                            currencyValue={
                              EUR.toLocaleString('en-US', {
                                maximumFractionDigits: 2,
                              }) ?? 0.0
                            }
                          />

                          <OperatorIncomeItem
                            color={COLORS.green}
                            currencyName="USD"
                            currencyValue={
                              USD.toLocaleString('en-US', {
                                maximumFractionDigits: 2,
                              }) ?? 0.0
                            }
                          />
                        </View>

                        <View style={styles.itemsView}>
                          <OperatorIncomeItem
                            color={COLORS.purple}
                            currencyName="EGP"
                            currencyValue={
                              EGP.toLocaleString('en-US', {
                                maximumFractionDigits: 2,
                              }) ?? 0.0
                            }
                          />

                          <OperatorIncomeItem
                            color={COLORS.orange}
                            currencyName="GBP"
                            currencyValue={
                              GBP.toLocaleString('en-US', {
                                maximumFractionDigits: 2,
                              }) ?? 0.0
                            }
                          />
                        </View>

                        <Text style={styles.totalView}>
                          Total{' '}
                          <Text style={styles.totalText}>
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
            <View style={styles.noContentView}>
              <Text style={styles.noContentText}>No content found</Text>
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
