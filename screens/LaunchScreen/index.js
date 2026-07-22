import {ImageBackground, StyleSheet, View} from 'react-native';
import React from 'react';

import {LaunchImage} from '../../assets';
import CTButton from '../../components/CTButton';
import CONSTANTS from '../../utils/constants';
import CTLabel from '../../components/CTLabel';
import {useNavigation} from '@react-navigation/native';
import {RouteNames} from '../../utils/routesName';

const Launch = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <ImageBackground style={styles.imageBackground} source={LaunchImage}>
        <CTLabel
          text={CONSTANTS.TEXT.CREATE_AN_ACCOUNT}
          fontSize={CONSTANTS.THEME.typography.fontSizes.xl}
        />
        <CTButton
          text={CONSTANTS.TEXT.CONTINUE}
          backgroundColor={CONSTANTS.THEME.colors.PRIMARY_COLOR}
          fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
          onHandlePress={() => navigation.navigate(RouteNames.LOGIN)}
          customStyle={styles.button}
        />
      </ImageBackground>
    </View>
  );
};

export default Launch;

const styles = StyleSheet.create({
  container: {flex: 1},
  imageBackground: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  button: {
    width: CONSTANTS.THEME.size.WIDTH * 0.9,
    borderRadius: CONSTANTS.THEME.size.BUTTON_HEIGHT / 2,
    bottom: CONSTANTS.THEME.size.BUTTON_HEIGHT,
    position: 'absolute',
  },
});
