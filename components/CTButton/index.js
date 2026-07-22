import {TouchableOpacity} from 'react-native';
import React from 'react';
import CONSTANTS from '../../utils/constants';
import styles from './styles';
import CTLabel from '../CTLabel';

const CTButton = ({
  text,
  backgroundColor = CONSTANTS.THEME.colors.PRIMARY_COLOR,
  fontSize = CONSTANTS.THEME.typography.fontSizes.md,
  fontFamily = CONSTANTS.THEME.typography.fontFamily.Medium,
  textColor = CONSTANTS.THEME.colors.TEXT_COLOR,
  customStyle = {},
  onHandlePress,
  leftIcon,
  rightIcon,
  disabled = false,
  disabledColor = CONSTANTS.THEME.colors.GREY_TEXT_COLOR,
}) => {
  return (
    <TouchableOpacity
      onPress={onHandlePress}
      activeOpacity={0.8}
      disabled={disabled}
      style={[
        styles.mainContainer,
        {
          backgroundColor: disabled ? disabledColor : backgroundColor,
          ...customStyle,
        },
      ]}>
      {leftIcon && <>{leftIcon}</>}
      <CTLabel
        text={text}
        color={textColor}
        fontSize={fontSize}
        fontFamily={fontFamily}
        customStyle={styles.textStyle}
      />
      {rightIcon && <>{rightIcon}</>}
    </TouchableOpacity>
  );
};

export default CTButton;
