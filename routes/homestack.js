import React from 'react';
import {Home, CreateStory, PlayStory} from '../screens';
import {RouteNames} from '../utils/routesName';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

const HomeStack = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name={RouteNames.HOME} component={Home} />
      <Stack.Screen name={RouteNames.CREATE_STORY} component={CreateStory} />
      <Stack.Screen name={RouteNames.PLAY_STORY} component={PlayStory} />
    </Stack.Navigator>
  );
};

export default HomeStack;
