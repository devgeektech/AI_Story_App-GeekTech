// import components goes here
import {SafeAreaView} from 'react-native';
import React from 'react';
import styles from './styles';

const CTSafeAreaView = ({children}) => {
  // Main Container with SafeAreaView
  return <SafeAreaView style={styles.mainContainer}>{children}</SafeAreaView>;
};
// exporting component
export default CTSafeAreaView;
