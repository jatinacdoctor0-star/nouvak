import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Image,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Modal,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import MapView, { Circle, Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import Geolocation from '@react-native-community/geolocation';
import MainContainer from '../../components/common/MainContainer';
import Header from '../../components/atoms/Header';
import Colors from '../../constants/Colors';
import AppText from '../../components/atoms/AppText';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import images from '../../assets/Images/images';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import { SafeAreaView } from 'react-native-safe-area-context';
import useApi from '../../hooks/useApi';
import { addNewaddress } from '../../services/userService';
import { useNavigation } from '@react-navigation/native';

const Sleectmaplocation = () => {
  const navigation = useNavigation();
  const { request } = useApi(addNewaddress);

  const mapRef = useRef();
  const placesRef = useRef();
  const [isChecked, setIsChecked] = useState(false);
  const [Visble, setModalVisble] = useState(false);
  const [Loading, setLoading] = useState(false);
  const [region, setRegion] = useState(null);
  const [address, setAddress] = useState({});
  console.log(address);
  const SERVICE_CENTER_LAT = 51.5074; // London
  const SERVICE_CENTER_LNG = -0.1278;
  const SERVICE_RADIUS_KM = 40;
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
  // ✅ Current Location
  useEffect(() => {
    Geolocation.getCurrentPosition(
      pos => {
        const { latitude, longitude } = pos.coords;

        const newRegion = {
          latitude,
          longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        };

        setRegion(newRegion);
        getAddressFromLatLng(latitude, longitude);
      },
      err => console.log(err),
      { enableHighAccuracy: false },
    );
  }, []);
  const [name, setname] = useState('');
  console.log(name, 'llooooo');

  const [nameError, setNameError] = useState(false);
  // 🔁 Reverse Geocoding (Optimized)
  const getAddressFromLatLng = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyAhiP6RSDdb6f0pUauBgmR6iFrVbudqnu8`,
      );
      const json = await res.json();

      const components = json.results[0]?.address_components;

      const get = type =>
        components?.find(c => c.types.includes(type))?.long_name;

      const formatted = json.results[0]?.formatted_address;

      const city =
        get('locality') ||
        get('postal_town') ||
        get('administrative_area_level_2') ||
        get('sublocality');

      const state =
        get('administrative_area_level_1') ||
        get('administrative_area_level_2') ||
        get('administrative_area_level_3');
      console.log(get(), '()()()()()()()()()()(');
      const payload = {
        // latitude: lat,
        // longitude: lng,
        ownerName: name,
        isDefault: isChecked,

        houseNumber: get('street_number'),
        street: get('route'),
        state: state,
        city: city,
        zipCode: get('postal_code'),
        landmark: formatted,
        saveAs: 'Home',
      };

      setAddress(payload);
      // handleSubmit(payload)
      // ✅ Input me show karo
      placesRef.current?.setAddressText(formatted);
    } catch (err) {
      console.log(err);
    }
  };

  if (!region) return null;
  const distance = getDistance(
    region.latitude,
    region.longitude,
    SERVICE_CENTER_LAT,
    SERVICE_CENTER_LNG,
  );

  console.log(address, 'my payload');

  const handleSubmit = async () => {
    if (!name || name.trim() === '') {
      setNameError(true);
      return;
    }
    try {
      setLoading(true);

      const res = await request(address);

      if (res?.success === true) {
        navigation.goBack();
      }
    } catch (e) {
      Alert.alert('Error', 'API failed');
    } finally {
      setLoading(false);
    }
  };
  return (
    // <MainContainer>
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors?.background }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={10} // header height ke hisaab se adjust karo
      >
        <View
          style={{
            flex: 1,
            backgroundColor: Colors?.background,
            paddingBottom: 20,
            // paddingHorizontal: 12,
          }}
        >
          {/* 🔍 Search (Top Overlay) */}
          <Header title={'Select Location'} />
          <View style={styles.searchBox}>
            <GooglePlacesAutocomplete
              ref={placesRef}
              placeholder="Search London Address"
              fetchDetails={true}
              onPress={(data, details = null) => {
                const loc = details.geometry.location;

                const newRegion = {
                  latitude: loc.lat,
                  longitude: loc.lng,
                  latitudeDelta: 0.01,
                  longitudeDelta: 0.01,
                };

                setRegion(newRegion);

                // smooth move
                mapRef.current?.animateToRegion(newRegion, 500);

                getAddressFromLatLng(loc.lat, loc.lng);
              }}
              query={{
                key: 'AIzaSyAhiP6RSDdb6f0pUauBgmR6iFrVbudqnu8',
                language: 'en',
                components: 'country:gb',
              }}
              styles={{
                textInput: styles.input,
              }}
            />
          </View>

          {/* 🗺️ Map */}
          <MapView
            provider={PROVIDER_GOOGLE}
            ref={mapRef}
            style={{ flex: 1 }}
            initialRegion={region}
          >
            {/* 🔵 Service Area Circle */}
            <Circle
              center={{
                latitude: SERVICE_CENTER_LAT,
                longitude: SERVICE_CENTER_LNG,
              }}
              radius={SERVICE_RADIUS_KM * 1000}
              strokeColor={Colors?.primary}
              fillColor="rgba(100,26,137,0.15)"
            />

            <Marker
              coordinate={region}
              draggable
              onDragEnd={e => {
                const { latitude, longitude } = e.nativeEvent.coordinate;

                setRegion(prev => ({
                  ...prev,
                  latitude,
                  longitude,
                }));

                getAddressFromLatLng(latitude, longitude);
              }}
            />
          </MapView>

          <View
            style={{
              backgroundColor: Colors?.background,
              paddingHorizontal: 12,
            }}
          >
            <View
              style={{
                marginTop: 10,
                borderColor: Colors?.iconGray,
                borderWidth: 1,
                borderRadius: 12,
                padding: 8,
                paddingBottom: 20,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image
                  source={images?.locationpin}
                  style={{ width: wp(5), height: wp(5) }}
                />
                <AppText
                  Title={address?.street}
                  style={{
                    fontSize: rf(12),
                    fontFamily: Fonts?.Jakarta600,
                    marginLeft: 7,
                    color: Colors?.black,
                  }}
                />
              </View>
              <AppText
                Title={`${address?.state} ${address?.landmark}`}
                style={{
                  color: Colors?.black,
                  fontSize: rf(12),
                  fontFamily: Fonts?.Jakarta400,
                  //   marginLeft: 7,
                  marginTop: 5,
                }}
              />
            </View>
          </View>
          <PrimaryButton
            onPress={() => {
              if (distance > SERVICE_RADIUS_KM) {
                Alert.alert(
                  'Not Serviceable',
                  'This location is outside service area',
                );
              } else {
                setModalVisble(true);
              }
            }}
            title={'Add Address'}
            style={{ marginTop: 20, marginBottom: 0, marginHorizontal: 12 }}
          />

          <Modal
            visible={Visble}
            transparent={true}
            animationType="slide"
            onRequestClose={() => setModalVisble(false)}
          >
            <View style={styles.modalOverlay}>
              {/* Outside click close */}
              <TouchableOpacity
                style={{ flex: 1 }}
                onPress={() => setModalVisble(false)}
              />
              <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ width: '100%' }}
              >
                {/* Bottom Sheet */}
                <View style={styles.modalContainer}>
                  <Text style={styles.modalTitle}>Service To</Text>
                  <Text style={{ marginTop: 10 }}>{address?.street}</Text>
                  <Text>
                    {address?.state} {address?.landmark}
                  </Text>
                  <View
                    style={[
                      styles.inputBox,
                      { borderColor: nameError ? 'red' : Colors?.borderColor },
                    ]}
                  >
                    <TextInput
                      placeholder="Enter Full Name"
                      placeholderTextColor={Colors?.iconGray}
                      style={styles.input1}
                      value={name}
                      onChangeText={e => setname(e)}
                    />
                  </View>
                  {nameError && (
                    <Text style={{ color: 'red', fontSize: 12, marginTop: 5 }}>
                      Name is required
                    </Text>
                  )}
                  {/* <View style={styles?.inputBox}>
                  <TextInput
                    placeholder="10-digit mobile number"
                    placeholderTextColor={Colors?.iconGray}
                    style={styles.input1}
                    keyboardType="number-pad"
                  />
                </View> */}

                  <TouchableOpacity
                    style={[styles?.rowContainerr, { marginTop: 15 }]}
                    onPress={() => setIsChecked(!isChecked)}
                  >
                    <Image
                      source={isChecked ? images?.check : images?.uncheck}
                      style={{ width: wp(5), height: wp(5) }}
                    />
                    <AppText
                      Title={'Make this my default address'}
                      style={{
                        marginLeft: 10,
                        fontFamily: Fonts?.Jakarta400,
                        fontSize: rf(12),
                        color: Colors?.black,
                      }}
                    />
                  </TouchableOpacity>
                  <PrimaryButton
                    title="Save Address"
                    onPress={handleSubmit}
                    style={{ marginTop: 20 }}
                    loading={Loading}
                  />
                </View>
              </KeyboardAvoidingView>
            </View>
          </Modal>

          {/* </MainContainer> */}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Sleectmaplocation;

const styles = StyleSheet.create({
  rowContainerr: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
  },
  input1: {
    flex: 1,
    fontSize: rf(13),
    fontFamily: Fonts?.Jakarta500,
    color: Colors?.black,
  },
  inputBox: {
    borderColor: Colors?.borderColor,
    borderWidth: 1,
    marginTop: 8,
    padding: 12,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors?.white,
  },
  searchBox: {
    position: 'absolute',
    top: 60,
    width: '90%',
    alignSelf: 'center',
    zIndex: 1,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
  },
  bottomBox: {
    padding: 10,
    backgroundColor: 'red',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)', // transparent dark
    justifyContent: 'flex-end',
  },

  modalContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    minHeight: 200,
  },

  modalTitle: {
    fontSize: rf(13),
    fontWeight: '600',
  },
});
