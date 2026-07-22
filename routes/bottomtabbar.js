import {View, Image, StyleSheet} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {RouteNames} from '../utils/routesName';
import CTLabel from '../components/CTLabel';
import CONSTANTS from '../utils/constants';
import {
  ActiveTabHome,
  ActiveTabProfile,
  InactiveTabHome,
  InactiveTabProfile,
} from '../assets';
import HomeStack from './homestack';
import ProfileStack from './profilestack';
import {getFocusedRouteNameFromRoute} from '@react-navigation/native';
import Emitter from '../utils/eventEmitter';

const BottomTabBar = () => {
  const Tab = createBottomTabNavigator();
  const tabBarStyle = {
    backgroundColor: CONSTANTS.THEME.colors.SECONDARY_COLOR,
    height: CONSTANTS.THEME.size.HEIGHT * 0.1,
    elevation: 0,
    borderTopWidth: 0,
  };

  const getTabBarVisibility = route => {
    const routeName = getFocusedRouteNameFromRoute(route) || '';
    const hideOnScreens = [
      RouteNames.CREATE_STORY,
      RouteNames.LAUNCH,
      RouteNames.LOGIN,
      RouteNames.PERSONAL_INFO,
    ]; // put here name of screen where you want to hide tabBar
    const isIncludes = hideOnScreens.indexOf(routeName) <= -1;
    if (!isIncludes) {
      return {...tabBarStyle, display: 'none', height: 0};
    } else {
      return tabBarStyle;
    }
  };
  const renderHomeTabBarLabelItem = focused => (
    <View style={styles.iconContainer}>
      {focused ? (
        <Image source={ActiveTabHome} style={styles.icon} />
      ) : (
        <Image source={InactiveTabHome} style={styles.icon} />
      )}
    </View>
  );

  const renderHomeTabBarItem = focused => (
    <CTLabel
      text={CONSTANTS.TEXT.HOME}
      fontSize={CONSTANTS.THEME.typography.fontSizes.sm}
      color={
        focused
          ? CONSTANTS.THEME.colors.WHITE_COLOR
          : CONSTANTS.THEME.colors.GREY_COLOR
      }
      customStyle={{
        fontFamily: CONSTANTS.THEME.typography.fontFamily.Regular,
      }}
    />
  );

  const renderProfileTabBarLabelItem = focused => (
    <CTLabel
      text={CONSTANTS.TEXT.PROFILE}
      fontSize={CONSTANTS.THEME.typography.fontSizes.sm}
      color={
        focused
          ? CONSTANTS.THEME.colors.WHITE_COLOR
          : CONSTANTS.THEME.colors.GREY_COLOR
      }
      style={{
        fontFamily: CONSTANTS.THEME.typography.fontFamily.Regular,
      }}
    />
  );
  const renderProfileTabBarIconItem = focused => (
    <View style={styles.iconContainer}>
      {focused ? (
        <Image source={ActiveTabProfile} style={styles.icon} />
      ) : (
        <Image source={InactiveTabProfile} style={styles.icon} />
      )}
    </View>
  );
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: tabBarStyle,
      }}>
      <Tab.Screen
        options={({route}) => ({
          tabBarLabel: ({focused}) => renderHomeTabBarItem(focused),
          tabBarStyle: getTabBarVisibility(route),
          tabBarIcon: ({focused}) => renderHomeTabBarLabelItem(focused),
        })}
        name={RouteNames.HOME_STACK}
        component={HomeStack}
        listeners={{
          tabPress: e => {
            Emitter.emit(CONSTANTS.EVENTS.STOP_PLAYING);
          },
        }}
      />
      <Tab.Screen
        options={({route}) => ({
          tabBarLabel: ({focused}) => renderProfileTabBarLabelItem(focused),
          tabBarStyle: getTabBarVisibility(route),
          tabBarIcon: ({focused}) => renderProfileTabBarIconItem(focused),
        })}
        name={RouteNames.PROFILE_STACK}
        component={ProfileStack}
        listeners={{
          tabPress: e => {
            Emitter.emit(CONSTANTS.EVENTS.STOP_PLAYING);
          },
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  icon: {height: 33, width: 33},
  iconContainer: {marginTop: 12},
});

export default BottomTabBar;
