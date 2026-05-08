import { Image, Platform, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Colors from '../constants/Colors';
import { rf, wp, hp } from '../utils/Responvie';
import { Fonts } from '../constants/Fonts';
import Home from '../screens/BottomTabs/Home';
import Shop from '../screens/BottomTabs/Shop';
import AMC from '../screens/BottomTabs/AMC';
import Control from '../screens/BottomTabs/Control';
import Profile from '../screens/BottomTabs/Profile';
import images from '../assets/Images/images';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Help from '../screens/ProfileScreens/Help';
const BottomNavigation = () => {
  const Tab = createBottomTabNavigator();
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,

        tabBarInactiveTintColor: Colors.iconGray,
        tabBarStyle: {
          paddingVertical: 20,
          position: 'absolute',
          // paddingBottom: 0,
          backgroundColor: Colors?.background,
          bottom: Platform?.OS == 'ios' ? 0 : 0,

          height: Platform?.OS === 'ios' ? hp(10) : hp(8),
        },
        tabBarLabelStyle: {
          // backgroundColor: 'red',

          // paddingBottom: 50
          // ,
          // bottom: 20,
          fontSize: rf(12),
          fontFamily: Fonts.Jakarta700,
          marginTop: 5,
        },
      }}
    >
      <Tab.Screen
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={images?.HomeIcon}
              style={{
                width: wp(7),
                height: wp(7),
                resizeMode: 'contain',
                tintColor: focused ? Colors.primary : Colors.iconGray,
              }}
            />
          ),
        }}
        name="Home"
        component={Home}
      />
      {/* <Tab.Screen
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={images?.ShopIcon}
              style={{
                width: wp(7),
                height: wp(7),
                resizeMode: 'contain',
                tintColor: focused ? Colors.primary : Colors.iconGray,
              }}
            />
          ),
        }}
        name="Shop"
        component={Shop}
      />
      <Tab.Screen
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={images?.AMCIcon}
              style={{
                width: wp(7),
                height: wp(7),
                resizeMode: 'contain',
                tintColor: focused ? Colors.primary : Colors.iconGray,
              }}
            />
          ),
        }}
        name="AMC"
        component={AMC}
      />
      <Tab.Screen
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={images?.ControlIcon}
              style={{
                width: wp(7),
                height: wp(7),
                resizeMode: 'contain',
                tintColor: focused ? Colors.primary : Colors.iconGray,
              }}
            />
            ),
            }}
            name="Control"
            component={Control}
            /> */}
      <Tab.Screen
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={images?.ProfileIcon}
              style={{
                width: wp(7),
                height: wp(7),
                resizeMode: 'contain',
                tintColor: focused ? Colors.primary : Colors.iconGray,
              }}
            />
          ),
        }}
        name="Profile"
        component={Profile}
      />
      <Tab.Screen
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={images?.support}
              style={{
                width: wp(7),
                height: wp(7),
                resizeMode: 'contain',
                tintColor: focused ? Colors.primary : Colors.iconGray,
              }}
            />
          ),
        }}
        name="Support"
        component={Help}
      />
    </Tab.Navigator>
  );
};

export default BottomNavigation;

const styles = StyleSheet.create({});
