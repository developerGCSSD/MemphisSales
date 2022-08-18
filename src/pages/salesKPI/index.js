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
import AverageReportItem from '../../components/averageReportItem';
import ReportItem from '../../components/reportItem';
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
      props.company,
      moment(props.startDate).format('YYYY-MM-DD'),
      moment(props.endDate).format('YYYY-MM-DD'),
      props.departments,
      props.filterStaff,
      props.currency,
      props.systemUser?.token,
    )
      .then(response => {
        setData(response);
        props.setting('data', response);
        props.setting(
          'company',
          response?.companies?.filter(
            item => item == props.systemUser.company_id,
          )[0]?.id ?? 0,
        );
        props.setting(
          'currency',
          response?.currencies?.filter(item => item.name == response.abbrev)[0],
        )?.id ?? 0;
        setLoading(false);
      })
      .catch(error => console.error('GetSalesKPI Call', error));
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
            style={styles.activityIndicator}
            color={COLORS.purple}
          />
        </View>
      ) : (
        <View style={styles.contentView}>
          <View style={styles.dateView}>
            <Text style={styles.dateText}>Period From: </Text>

            <Text style={styles.dateBoldText}>{data?.startDate} </Text>

            <Text style={styles.dateText}>To: </Text>

            <Text style={styles.dateBoldText}>{data?.endDate}</Text>
          </View>

          <Text style={{...styles.dateBoldText, marginBottom: 0}}>
            Requests KPI
          </Text>

          <Text
            style={{
              ...styles.dateText,
              marginBottom: 0,
              marginTop: 5,
            }}>
            {`Total Period Requests' Income ${totalIncome.toLocaleString(
              'en-US',
              {
                maximumFractionDigits: 2,
              },
            )} ${data?.abbrev}`}
          </Text>

          <View style={styles.itemsView}>
            <DropShadow
              style={{
                shadowColor: COLORS.darkBlack,
                shadowOffset: {width: 1, height: 1},
                shadowOpacity: 0.2,
                shadowRadius: 2,
              }}>
              <View
                style={{
                  ...styles.dropShadowView,
                  height: viewHeight,
                }}
                onLayout={event => {
                  find_dimensions(event.nativeEvent.layout);
                }}>
                <ReportItem
                  header="Internal"
                  CA={
                    (iConfirmed / iRequests ? iConfirmed / iRequests : 0.0) *
                    (100).toFixed(2)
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
              <View
                style={{
                  ...styles.dropShadowView,
                  height: viewHeight,
                }}
                onLayout={event => {
                  find_dimensions(event.nativeEvent.layout);
                }}>
                <ReportItem
                  header="External"
                  CA={
                    (eConfirmed / eRequests ? eConfirmed / eRequests : 0.0) *
                    (100).toFixed(2)
                  }
                  arrived={eRequests}
                  confirmed={eConfirmed}
                />
              </View>
            </DropShadow>
          </View>

          <Text style={styles.averageHeader}>Average Values​</Text>

          <View style={styles.averageView}>
            <AverageReportItem
              viewHeight={viewHeight}
              onLayout={event => {
                find_dimensions(event.nativeEvent.layout);
              }}
              header="Avg reply​"
              value={parseInt(
                data?.info?.summary?.creplies[0]['0']?.average ?? 0,
              ).toFixed(1)}
              color={COLORS.blue}
            />

            <AverageReportItem
              viewHeight={viewHeight}
              onLayout={event => {
                find_dimensions(event.nativeEvent.layout);
              }}
              header="Avg response time​​"
              value={responseTime.toFixed(1)}
              color={COLORS.orange}
            />
          </View>

          <View
            style={{
              ...styles.averageView,
              marginTop: 5,
            }}>
            <AverageReportItem
              viewHeight={viewHeight}
              onLayout={event => {
                find_dimensions(event.nativeEvent.layout);
              }}
              header="Avg confirmation rate​"
              value={((iConfirmed + eConfirmed) / (iRequests + eRequests)
                ? (iConfirmed + eConfirmed) / (iRequests + eRequests)
                : 0.0 * 100
              )?.toFixed(2)}
              color={COLORS.purple}
              confirmed={true}
            />

            <AverageReportItem
              viewHeight={viewHeight}
              onLayout={event => {
                find_dimensions(event.nativeEvent.layout);
              }}
              header="Avg Income per request​"
              value={(totalIncome / (iConfirmed + eConfirmed)
                ? totalIncome / (iConfirmed + eConfirmed)
                : 0.0 * 100
              ).toLocaleString('en-US', {
                maximumFractionDigits: 2,
              })}
              color={COLORS.green}
              income={data?.abbrev}
            />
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
