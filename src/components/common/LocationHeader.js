import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useCallback, useState, useRef } from 'react';
import Colors from '../../constants/Colors';
import AppText from '../../components/atoms/AppText';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import images from '../../assets/Images/images';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import Geolocation from '@react-native-community/geolocation';
import { useLocation } from '../../context/LocationContext';

const LocationHeader = () => {
  const navigation = useNavigation();
  // const { setIsServiceable } = useLocation();
  const { setIsServiceable, location } = useLocation();

  const [address, setAddress] = useState('...');
  const [temperature, setTemperature] = useState(null);
  const [loading, setLoading] = useState(true);

  const INDORE_LAT = 51.5074;
  const INDORE_LNG = -0.1278;
  const SERVICE_RADIUS_KM = 32;

  const getWeather = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m`,
      );
      const data = await res.json();

      if (data?.current?.temperature_2m) {
        setTemperature(Math.round(data.current.temperature_2m));
      }
    } catch (err) {
      console.log('Weather error:', err);
    }
  };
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

  const getAddressFromCoords = async (lat, lng) => {
    try {
      // 🔥 Google Geocoding API (replace API KEY)
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyAhiP6RSDdb6f0pUauBgmR6iFrVbudqnu8`,
      );
      const data = await res.json();

      if (data.results.length > 0) {
        setAddress(data.results[0].formatted_address);
      } else {
        setAddress('Location not found');
      }
    } catch (err) {
      console.log(err);
      setAddress('Error fetching location');
    } finally {
      setLoading(false);
    }
  };

  const checkServiceArea = () => {
    setLoading(true);

    Geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;

        // ✅ service check
        const distance = getDistance(
          latitude,
          longitude,
          INDORE_LAT,
          INDORE_LNG,
        );
        setIsServiceable(distance <= SERVICE_RADIUS_KM);

        // ✅ get address
        getAddressFromCoords(latitude, longitude);
        getWeather(latitude, longitude);
      },
      error => {
        console.log('Location error:', error);
        setIsServiceable(false);
        setAddress('Location denied');
        setLoading(false);
      },
      { enableHighAccuracy: false, timeout: 15000 },
    );
  };

  const hasFetched = useRef(false);

  useEffect(() => {
    // ✅ Agar user ne manually location select ki hai
    if (location?.coords) {
      setAddress(location.address);
      getWeather(location.coords.latitude, location.coords.longitude);
      setLoading(false);
    } else {
      // ✅ warna current GPS location lo
      if (!hasFetched.current) {
        hasFetched.current = true;
        checkServiceArea();
      }
    }
  }, [location]);
  return (
    <View style={styles.mainRowContainer}>
      <TouchableOpacity
        activeOpacity={0.1}
        onPress={() => navigation.navigate('LocationScreen')}
      >
        <AppText Title={'Location'} style={styles.locationtext} />

        <View style={styles.underContiner}>
          <Image
            source={images.LocationIcon}
            resizeMode="contain"
            style={styles.ImageIcon}
          />

          <AppText
            Title={
              loading
                ? '...'
                : address.length > 30
                ? address.substring(0, 60) + '...'
                : address
            }
            style={styles.locationtexte}
          />
        </View>
      </TouchableOpacity>

      <View style={styles.underRowContianer}>
        <Image source={images.CloudIcon} style={styles.Clouiconstyle} />
        <AppText
          Title={temperature !== null ? `${temperature}°` : '--'}
          style={styles.temratureText}
        />
      </View>
    </View>
  );
};

export default LocationHeader;

const styles = StyleSheet.create({
  mainRowContainer: {
    borderBottomWidth: 1,
    paddingBottom: 10,
    borderBottomColor: '#E8EFF6',
    backgroundColor: Colors.background,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationtext: {
    fontSize: rf(12),
    fontFamily: Fonts.Jakarta400,
    color: Colors.iconGray,
  },
  underContiner: {
    marginTop: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ImageIcon: {
    width: wp(6),
    height: wp(6),
  },
  locationtexte: {
    width: wp(60),
    color: Colors.black,
    fontSize: rf(12),
    fontFamily: Fonts.Jakarta600,
    marginLeft: 5,
  },
  underRowContianer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.8,
    borderColor: Colors.primary,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 100,
  },
  Clouiconstyle: {
    width: wp(7),
    height: wp(7),
    resizeMode: 'contain',
  },
  temratureText: {
    color: Colors.text,
    fontSize: rf(14),
    marginLeft: 5,
    fontFamily: Fonts.Jakarta700,
  },
});
