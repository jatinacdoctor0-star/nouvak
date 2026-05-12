import React, { useEffect } from 'react';
import { View, Text, Button, Alert, Platform, Linking } from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import Geocoder from 'react-native-geocoding';
import {
  request,
  PERMISSIONS,
  RESULTS,
  openSettings,
} from 'react-native-permissions';

// 🔑 Yaha apni API key daalo
Geocoder.init('AIzaSyAhiP6RSDdb6f0pUauBgmR6iFrVbudqnu8');

const LocationWithAddress = () => {
  useEffect(() => {
    getLocation();
  }, []);

  const requestLocationPermission = async () => {
    let permission;

    if (Platform.OS === 'android') {
      permission = PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
    } else {
      permission = PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;
    }

    const result = await request(permission);

    if (result === RESULTS.GRANTED) {
      return true;
    } else {
      Alert.alert('Permission Required', 'Location permission allow karo', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Settings', onPress: () => openSettings() },
      ]);
      return false;
    }
  };

  const getAddressFromLatLng = async (lat, lng) => {
    try {
      const json = await Geocoder.from(lat, lng);
      const address = json.results[0].formatted_address;

      console.log('📍 Address:', address);

      Alert.alert('Your Location 📍', address);
    } catch (error) {
      console.log('Geocoding Error:', error);
    }
  };

  const getLocation = async () => {
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) return;

    Geolocation.getCurrentPosition(
      async position => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        console.log('Lat:', lat);
        console.log('Lng:', lng);

        // 🔥 Convert to Place Name
        await getAddressFromLatLng(lat, lng);
      },
      error => {
        console.log(error);

        // ⚠️ GPS OFF
        if (error.code === 1) {
          // Permission denied
          Alert.alert('Permission Denied', 'Please allow location permission', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => openSettings() },
          ]);
        } else if (error.code === 2) {
          Alert.alert(
            'Location OFF hai',
            'Please apni device location ON karo',
            [
              {
                text: 'Turn ON',
                onPress: () => {
                  if (Platform.OS === 'android') {
                    Linking.openSettings();
                  } else {
                    openSettings();
                  }
                },
              },
              { text: 'Cancel', style: 'cancel' },
            ],
          );
        } else if (error.code === 3) {
          Alert.alert('Timeout', 'Location fetch timeout');
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
        showLocationDialog: true, // ✅ Google popup
      },
    );
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Get Current Location with Address</Text>
      <Button title="Get Location" onPress={getLocation} />
    </View>
  );
};

export default LocationWithAddress;
