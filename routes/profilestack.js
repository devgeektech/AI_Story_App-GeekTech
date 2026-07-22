import React from 'react';
import {RouteNames} from '../utils/routesName';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Profile, Login, PersonalInfo, ProfileSettings} from '../screens';

const ProfileStack = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name={RouteNames.PROFILE} component={Profile} />
      <Stack.Screen
        name={RouteNames.PROFILE_SETTINGS}
        component={ProfileSettings}
      />
      <Stack.Screen name={RouteNames.LOGIN} component={Login} />
      <Stack.Screen name={RouteNames.PERSONAL_INFO} component={PersonalInfo} />
    </Stack.Navigator>
  );
};

export default ProfileStack;
