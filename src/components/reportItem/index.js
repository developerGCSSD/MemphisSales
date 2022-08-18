import React from 'react';
import {Text, View} from 'react-native';
import styles from './styles';

const ReportItem = ({header, CA, arrived, confirmed}) => (
  <>
    <View style={styles.view2}>
      <Text style={styles.boldText}>{header}</Text>

      <View style={styles.rowView}>
        <Text style={{...styles.text1}}>C/A</Text>

        <Text style={{...styles.text2}}>{CA}%</Text>
      </View>
    </View>

    <View style={styles.view3}>
      <Text style={styles.text1}>Arrived</Text>

      <Text style={styles.text2}>{arrived}</Text>
    </View>

    <View style={styles.view3}>
      <Text style={styles.text1}>Confirmed</Text>

      <Text style={styles.text2}>{confirmed}</Text>
    </View>
  </>
);

export default ReportItem;
