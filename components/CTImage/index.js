import React from 'react';
import {TouchableOpacity} from 'react-native';
import styles from './style';
import FastImage from 'react-native-fast-image';

const CTImage = ({
  src,
  imageStyle,
  viewStyle,
  onHandlePress,
  disabled = false,
}) => {
  return (
    <TouchableOpacity
      style={[styles.viewContainer, viewStyle]}
      onPress={onHandlePress}
      activeOpacity={0.5}
      disabled={disabled}>
      <FastImage source={src} style={[styles.imageContainer, imageStyle]} />
    </TouchableOpacity>
  );
};

export default CTImage;
