// import components goes here
import {View, TouchableOpacity} from 'react-native';
import React from 'react';
import styles from './styles';
import CTLabel from '../CTLabel';
import CONSTANTS from '../../utils/constants';
import CTImage from '../CTImage';

const CTAccountOptions = ({title, description, image, onHandlePress}) => {
  return (
    <View style={styles.mainContainer}>
      <CTLabel
        text={title}
        fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
        fontSize={CONSTANTS.THEME.typography.fontSizes.xl}
      />
      {description && (
        <TouchableOpacity onPress={onHandlePress}>
          <CTLabel
            text={description}
            fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
            fontSize={CONSTANTS.THEME.typography.fontSizes.md}
          />
        </TouchableOpacity>
      )}
      <View style={styles.actionStyle}>
        <CTImage
          src={image}
          imageStyle={styles.editImageStyle}
          onHandlePress={() => {
            onHandlePress();
          }}
        />
      </View>

      <View style={styles.dividerStyle} />
    </View>
  );
};
// exporting component
export default CTAccountOptions;
