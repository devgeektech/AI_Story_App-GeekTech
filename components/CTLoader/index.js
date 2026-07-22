// import components goes here
import {View, Animated, Easing} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import CTLabel from '../CTLabel';
import CONSTANTS from '../../utils/constants';
import CTImage from '../CTImage';
import {Loading} from '../../assets';

const CTLoader = ({title, description}) => {
  let rotateValueHolder = new Animated.Value(0);
  const [seconds, setSeconds] = useState(180);

  useEffect(() => {
    startImageRotateFunction();
    let timer;
    timer = setInterval(() => {
      setSeconds(prevSeconds => prevSeconds - 1);
    }, 1000);
    return () => {
      clearInterval(timer);
    };
  }, []);

  const startImageRotateFunction = () => {
    rotateValueHolder.setValue(0);
    Animated.timing(rotateValueHolder, {
      toValue: 1,
      duration: 1500,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start(() => startImageRotateFunction());
  };

  const secondsToMinutes = seconds => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${("00"+remainingSeconds).slice(-2)}`;
  };

  const rotateData = rotateValueHolder.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.mainContainer}>
      <CTLabel
        text={title}
        fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
        fontSize={CONSTANTS.THEME.typography.fontSizes['4xl']}
      />
      {description && (
        <CTLabel
          text={description}
          fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
          fontSize={CONSTANTS.THEME.typography.fontSizes.md}
          color={CONSTANTS.THEME.colors.GREY_TEXT_COLOR}
        />
      )}
      <CTLabel
        textAlign="center"
        text={CONSTANTS.TEXT.LOADER_MESSAGE}
        fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
        fontSize={CONSTANTS.THEME.typography.fontSizes.lg}
      />

      <CTLabel
        textAlign="center"
        text={`${CONSTANTS.TEXT.STORY_TIMER_MESSAGE}${secondsToMinutes(
          seconds,
        )}`}
        fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
        fontSize={CONSTANTS.THEME.typography.fontSizes.lg}
      />
      <Animated.View
        style={[styles.loaderContainer, {transform: [{rotate: rotateData}]}]}>
        <CTImage src={Loading} imageStyle={styles.loaderImageStyle} />
      </Animated.View>

      <CTLabel
        text={CONSTANTS.TEXT.LOADING}
        fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
        fontSize={CONSTANTS.THEME.typography.fontSizes.md}
      />
    </View>
  );
};
// exporting component
export default CTLoader;
