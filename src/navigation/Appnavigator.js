import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Splash from '../screens/Auth/Splash/Splash';
import Login from '../screens/Auth/Login/Login';
import Otp from '../screens/Auth/OTP/Otp';
import BottomNavigation from '../navigation/BottomNavigation';
import LocationScreen from '../components/molecules/LocationScreen';
import Bookingscreen from '../screens/BookingScreens/Bookingscreen';
import ViewCart from '../screens/ViewCart/ViewCart';
import Addnewaddress from '../screens/Address/Addnewaddress';
import Sleectmaplocation from '../screens/Address/Sleectmaplocation';
import Help from '../screens/ProfileScreens/Help';
import ManageAddress from '../screens/Address/ManageAddress';
import Requestaquote from '../screens/Requestaqupte/Requestaquote';
import BookingCompleteScreens from '../screens/Completescreens/BookingCompleteScreens';
import AMCRequestquote from '../screens/Requestaqupte/AMCRequestquote';
import ViewamcRequest from '../screens/Requestaqupte/ViewamcRequest';
import UpadteProfile from '../screens/ProfileScreens/UpadteProfile';
import ViewSellOldBoiler from '../screens/Requestaqupte/ViewSellOldBoiler';
import Notification from '../screens/ProfileScreens/Notification';
const Appnavigator = () => {
  const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false, animation: 'default' }}
      >
        <Stack.Screen component={Splash} name="Splash" />
        <Stack.Screen component={Login} name="Login" />
        <Stack.Screen component={Otp} name="Otp" />
        <Stack.Screen component={BottomNavigation} name="BottomNavigation" />
        <Stack.Screen component={LocationScreen} name="LocationScreen" />
        <Stack.Screen component={Bookingscreen} name="Bookingscreen" />
        <Stack.Screen component={ViewCart} name="ViewCart" />
        <Stack.Screen component={Addnewaddress} name="Addnewaddress" />
        <Stack.Screen component={Sleectmaplocation} name="Sleectmaplocation" />
        <Stack.Screen component={Help} name="Help" />
        <Stack.Screen component={ManageAddress} name="ManageAddress" />
        <Stack.Screen component={Requestaquote} name="Requestaquote" />
        <Stack.Screen
          component={BookingCompleteScreens}
          name="BookingCompleteScreens"
        />
        <Stack.Screen component={AMCRequestquote} name="AMCRequestquote" />
        <Stack.Screen component={ViewamcRequest} name="ViewamcRequest" />
        <Stack.Screen component={UpadteProfile} name="UpadteProfile" />
        <Stack.Screen component={ViewSellOldBoiler} name="ViewSellOldBoiler" />
        <Stack.Screen component={Notification} name="Notification" />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Appnavigator;
