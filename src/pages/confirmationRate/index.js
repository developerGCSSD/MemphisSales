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
import ReportItem from '../../components/reportItem';
import {COLORS} from '../../res/colors';
import styles from './styles';

const confirmationRate = props => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    loading == false ? setLoading(true) : null;

    GetConfirmationRate(
      props.systemUser?.id,
      props.systemUser?.AccessPermissions['Manage All Companies']._update,
      props.company,
      moment(props.startDate).format('YYYY-MM-DD'),
      moment(props.endDate).format('YYYY-MM-DD'),
      props.departments,
      props.systemUser?.token,
    )
      .then(response => {
        setData(response);
        props.setting('data', response);
        props.setting(
          'company',
          response?.companies?.filter(
            item => item.id == props.systemUser.company_id,
          )[0]?.id ?? 0,
        );
        setLoading(false);
      })
      .catch(error => console.error('GetConfirmationRate Call', error));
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
            <Text style={styles.dateViewText}>Period From: </Text>

            <Text style={styles.dateViewBoldText}>{data.start_date} </Text>

            <Text style={styles.dateViewText}>To: </Text>

            <Text style={styles.dateViewBoldText}>{data.end_date}</Text>
          </View>

          {data?.results.length > 0 ? (
            <View style={styles.contentView}>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={data.results}
                contentContainerStyle={styles.flatListContentContainer}
                renderItem={({item}) => {
                  const totalIncome =
                    parseFloat(item.default_currency_income) ?? 0.0;
                  const iRequests = item?.irequests ?? 0;
                  const iConfirmed = item?.iconfirmed ?? 0;
                  const eRequests = item?.erequests ?? 0;
                  const eConfirmed = item?.econfirmed ?? 0;
                  return (
                    <View style={styles.flatListView}>
                      <Text style={styles.staffName}>{item.name}</Text>

                      <Text style={{...styles.flatListText, marginTop: 5}}>
                        Total Income{' '}
                        {totalIncome.toLocaleString('en-US', {
                          maximumFractionDigits: 2,
                        })}{' '}
                        EGP
                      </Text>

                      <View style={styles.flatListItemsView}>
                        <DropShadow
                          style={{
                            shadowColor: COLORS.darkBlack,
                            shadowOffset: {width: 1, height: 1},
                            shadowOpacity: 0.2,
                            shadowRadius: 2,
                          }}>
                          <View style={styles.view1}>
                            <ReportItem
                              header="Internal"
                              CA={
                                (iConfirmed / iRequests
                                  ? iConfirmed / iRequests
                                  : 0.0) * (100).toFixed(2)
                              }
                              arrived={iRequests}
                              confirmed={iConfirmed}
                            />
                          </View>
                        </DropShadow>

                        <DropShadow
                          style={{
                            shadowColor: COLORS.darkBlack,
                            shadowOffset: {width: 1, height: 1},
                            shadowOpacity: 0.2,
                            shadowRadius: 2,
                          }}>
                          <View style={styles.view1}>
                            <ReportItem
                              header="External"
                              CA={
                                (eConfirmed / eRequests
                                  ? eConfirmed / eRequests
                                  : 0.0) * (100).toFixed(2)
                              }
                              arrived={eRequests}
                              confirmed={eConfirmed}
                            />
                          </View>
                        </DropShadow>
                      </View>
                    </View>
                  );
                }}></FlatList>
            </View>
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
  //console.log(state, 'confirmation Rate');
  return {
    systemUser: state.authReducer?.systemUser?.data,
  };
};

export default connect(mapStateToProps, null)(confirmationRate);
