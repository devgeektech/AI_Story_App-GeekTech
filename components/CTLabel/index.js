import {Text} from 'react-native';
import React from 'react';
import CONSTANTS from '../../utils/constants';
import styles from './styles';

const CTLabel = ({
  text,
  fontSize = CONSTANTS.THEME.typography.fontSizes.md,
  fontFamily = CONSTANTS.THEME.typography.fontFamily.Regular,
  color = CONSTANTS.THEME.colors.TEXT_COLOR,
  textAlign = 'left',
  customStyle = {},
  numberOfLines,
}) => {
  return (
    <Text
      numberOfLines={numberOfLines}
      lineBreakMode="tail"
      style={{
        ...styles.label,
        fontFamily,
        color,
        fontSize,
        textAlign,
        ...customStyle,
      }}>
      {text}
    </Text>
  );
};

export default CTLabel;
