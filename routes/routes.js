import {StatusBar} from 'react-native';
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import Auth from './auth';

const Routes = () => {
  return (
    <NavigationContainer>
      <StatusBar barStyle={'light-content'} />
      <Auth />
    </NavigationContainer>
  );
};

export default Routes;
