import {StyleSheet, View} from 'react-native';
import React from 'react';
import CONSTANTS from '../../utils/constants';

const CTBackground = ({
  children,
  backgroundColor = CONSTANTS.THEME.colors.DARK_BLUE,
}) => {
  return (
    <View style={[styles.container, {backgroundColor: backgroundColor}]}>
      {children}
    </View>
  );
};

export default CTBackground;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: CONSTANTS.THEME.colors.DARK_BLUE},
});
