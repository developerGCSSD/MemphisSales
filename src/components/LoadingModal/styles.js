import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
const styles = StyleSheet.create({
  activityIndicator: { bottom: height / 15 }
});

export default styles;
