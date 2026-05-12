import React, { useState, useRef } from 'react';
import { View, StyleSheet, Alert, TouchableOpacity, Text } from 'react-native';
import MapView, { Circle, Marker } from 'react-native-maps';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { useNavigation } from '@react-navigation/native';
import { useLocation } from '../../context/LocationContext';
import Colors from '../../constants/Colors';
import PrimaryButton from '../atoms/PrimaryButton';
import Header from '../atoms/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import MainContainer from '../common/MainContainer';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';

const LONDON_LAT = 51.5074;
const LONDON_LNG = -0.1278;
const SERVICE_RADIUS_KM = 40;

const LocationScreen = () => {
  const googleRef = useRef();
  const navigation = useNavigation();
  // const { setIsServiceable } = useLocation();
  const { setIsServiceable, setLocation } = useLocation();

  const [selectedAddress, setSelectedAddress] = useState('');
  console.log(selectedAddress, 'ajkdhasjkldhajklsdhklajsdh');
  const mapRef = useRef(null);

  // ✅ Default center pin
  const [selectedLocation, setSelectedLocation] = useState({
    latitude: LONDON_LAT,
    longitude: LONDON_LNG,
  });

  const getDistance = (lat1, lon1, lat2, lon2) => {
    const deg2rad = deg => deg * (Math.PI / 180);
    const R = 6371;

    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(deg2rad(lat1)) *
        Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) ** 2;

    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  };

  const onConfirmLocation = () => {
    const distance = getDistance(
      selectedLocation.latitude,
      selectedLocation.longitude,
      LONDON_LAT,
      LONDON_LNG,
    );

    if (distance <= SERVICE_RADIUS_KM) {
      setIsServiceable(true);
      setLocation({
        coords: selectedLocation,
        address: selectedAddress,
      });
      navigation.goBack();
    } else {
      setIsServiceable(false);
      Alert.alert('Not Serviceable', 'This location is outside service area');
    }
  };
  const getAddressFromCoords = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyAhiP6RSDdb6f0pUauBgmR6iFrVbudqnu8`,
      );
      const data = await res.json();

      if (data.results && data.results.length > 0) {
        setSelectedAddress(data.results[0].formatted_address);
        googleRef.current?.setAddressText(data.results[0].formatted_address);
      }
    } catch (error) {
      console.log('Geocode error:', error);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        {/* 🔍 Google Search */}
        <Header title={'Select Location'} />
        <GooglePlacesAutocomplete
          ref={googleRef}
          placeholder="Search location"
          fetchDetails={true}
          onPress={(data, details = null) => {
            const location = details.geometry.location;

            const newCoords = {
              latitude: location.lat,
              longitude: location.lng,
            };

            setSelectedLocation(newCoords);
            setSelectedAddress(data.description);
            // move map to searched place
            mapRef.current?.animateToRegion({
              ...newCoords,
              latitudeDelta: 0.05,
              longitudeDelta: 0.05,
            });
          }}
          query={{
            key: 'AIzaSyAhiP6RSDdb6f0pUauBgmR6iFrVbudqnu8',
            language: 'en',
            components: 'country:gb',
          }}
          styles={{
            container: {
              position: 'absolute',
              width: '90%',
              alignSelf: 'center',
              top: 60,
              zIndex: 1,
            },
          }}
        />

        {/* 🗺️ Map */}
        <MapView
          ref={mapRef}
          style={{ flex: 1 }}
          initialRegion={{
            latitude: selectedLocation.latitude,
            longitude: selectedLocation.longitude,
            latitudeDelta: 0.7,
            longitudeDelta: 0.7,
          }}
          onRegionChangeComplete={region => {
            const coords = {
              latitude: region.latitude,
              longitude: region.longitude,
            };

            setSelectedLocation(coords);
            getAddressFromCoords(coords.latitude, coords.longitude);
          }}
        >
          <Circle
            center={{ latitude: LONDON_LAT, longitude: LONDON_LNG }}
            radius={SERVICE_RADIUS_KM * 1000}
            strokeColor={Colors?.primary}
            fillColor="#641a8924"
          />

          {/* 📍 Draggable Marker */}
          <Marker
            coordinate={selectedLocation}
            draggable
            onDragEnd={e => {
              const coords = e.nativeEvent.coordinate;
              setSelectedLocation(coords);

              // 🔥 address bhi update karo
              getAddressFromCoords(coords.latitude, coords.longitude);
            }}
          />
        </MapView>

        {/* ✅ Confirm Button */}
        {/* <TouchableOpacity style={styles.button} onPress={onConfirmLocation}>
        <Text style={{ color: '#fff' }}>Confirm Location</Text>
      </TouchableOpacity> */}
        <Text
          style={{
            padding: 20,
            textAlign: 'center',
            width: wp(80),
            fontSize: rf(15),
            fontFamily: Fonts?.Jakarta500,
            alignSelf: 'center',
          }}
        >
          {selectedAddress || 'Select location'}
        </Text>
        <PrimaryButton
          onPress={onConfirmLocation}
          title={'Confirm Location'}
          style={{ borderRadius: 1, paddingVertical: 20 }}
        />
      </View>
    </SafeAreaView>
  );
};

export default LocationScreen;

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: Colors?.background,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
});
