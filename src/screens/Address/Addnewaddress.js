import {
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState, useRef, useEffect, useCallback } from 'react';
import useApi from '../../hooks/useApi';
import { addNewaddress } from '../../services/userService';
import { useNavigation } from '@react-navigation/native';
import MainContainer from '../../components/common/MainContainer';
import Header from '../../components/atoms/Header';
import Colors from '../../constants/Colors';
import images from '../../assets/Images/images';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import AppText from '../../components/atoms/AppText';
import PrimaryButton from '../../components/atoms/PrimaryButton';

const Addnewaddress = () => {
  const { request: addAddressRequest } = useApi(addNewaddress);
  const navigation = useNavigation();
  const [isChecked, setIsChecked] = useState(false);
  const [postcode, setPostcode] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [focusedInput, setFocusedInput] = useState(null);
  const [selectedType, setSelectedType] = useState('Home');
  const debounceRef = useRef(null);
  const abortControllerRef = useRef(null);
  const [addnewAddresloading, setaddnewAddresloading] = useState(false);
  // ✅ Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // ✅ UK postcode validation
  const isValidPostcode = useCallback(code => {
    const regex = /^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$/i;
    return regex.test(code);
  }, []);

  const fetchAddress = useCallback(
    async code => {
      if (!isValidPostcode(code)) {
        setError('Invalid postcode');
        setCity('');
        setStateName('');
        return;
      }

      // cancel previous request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      setLoading(true);
      setError('');

      try {
        const res = await fetch(`https://api.postcodes.io/postcodes/${code}`, {
          signal: controller.signal,
        });

        const data = await res.json();

        if (data.status === 200 && data.result) {
          setCity(data.result.admin_district || '');
          setStateName(data.result.region || '');
        } else {
          throw new Error('Invalid postcode');
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setCity('');
          setStateName('');
          setError('Unable to fetch postcode data');
        }
      } finally {
        setLoading(false);
      }
    },
    [isValidPostcode],
  );
  const payload = {
    ownerName: name,
    isDefault: isChecked,
    houseNumber: street, // ya alag field bana sakte ho
    street: street,
    state: stateName,
    city: city,
    zipCode: postcode,
    landmark: street,
    saveAs: selectedType, // Home / Office / Other
  };
  const { request } = useApi(addNewaddress);
  const [errors, setErrors] = useState({
    name: false,
    street: false,
    postcode: false,
    city: false,
    state: false,
    otherLabel: false,
  });
  const handleAddAddress = async () => {
    const newErrors = {
      name: !name.trim(),
      street: !street.trim(),
      postcode: !postcode.trim(),
      city: !city.trim(),
      state: !stateName.trim(),
      otherLabel: selectedType === 'Other' && !otherLabel.trim(),
    };

    setErrors(newErrors);

    // ❌ if any error exists → stop
    if (Object.values(newErrors).includes(true)) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    setaddnewAddresloading(true);

    const payload = {
      ownerName: name,
      isDefault: isChecked,
      houseNumber: street,
      street: street,
      state: stateName,
      city: city,
      zipCode: postcode,
      landmark: `${city} ${postcode}`,
      saveAs: selectedType === 'Other' ? otherLabel : selectedType,
    };

    try {
      const res = await request(payload);
      if (res?.success === true) {
        navigation.goBack();
      }
    } catch (e) {
      Alert.alert('Error', 'API failed');
    } finally {
      setaddnewAddresloading(false);
    }
  };

  const [name, setName] = useState('');
  const [street, setStreet] = useState('');
  // const handlePostcodeChange = useCallback(  //   text => {
  //     const formattedText = text.toUpperCase().trim().replace(/\s+/g, ' ');
  //     setPostcode(formattedText);
  //     setError('');

  //     if (debounceRef.current) {
  //       clearTimeout(debounceRef.current);
  //     }

  //     // only trigger if length is meaningful
  //     if (formattedText.length < 5) {
  //       setCity('');
  //       setStateName('');
  //       return;
  //     }

  //     debounceRef.current = setTimeout(() => {
  //       fetchAddress(formattedText);
  //     }, 500);
  //   },
  //   [fetchAddress],
  // );
  const handlePostcodeChange = useCallback(
    text => {
      const formattedText = text.toUpperCase().trim().replace(/\s+/g, ' ');

      setPostcode(formattedText);

      // ✅ error reset
      setErrors(prev => ({ ...prev, postcode: false }));
      setError('');

      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      if (formattedText.length < 5) {
        setCity('');
        setStateName('');
        return;
      }

      debounceRef.current = setTimeout(() => {
        fetchAddress(formattedText);
      }, 500);
    },
    [fetchAddress],
  );
  const [otherLabel, setOtherLabel] = useState('');
  return (
    <MainContainer>
      <Header title={'New Address '} />

      <TouchableOpacity
        onPress={() => navigation.replace('Sleectmaplocation')}
        activeOpacity={1}
        style={styles.searchBox}
      >
        <Image
          source={images?.searchIncon}
          style={{ width: wp(5), height: wp(5) }}
          resizeMode="contain"
        />
        <Text style={styles.searchText}>
          Enter your city, area, or landmark
        </Text>
      </TouchableOpacity>

      <Image source={images?.orWithLine} style={styles.orImage} />

      <AppText Title={'Full Name'} style={styles.labletext} />

      <View
        style={[
          styles.inputBox,
          {
            borderColor: errors.name
              ? 'red'
              : focusedInput === 'name'
              ? Colors.primary
              : Colors.borderColor,
          },
        ]}
      >
        <TextInput
          placeholder="John Doe"
          placeholderTextColor={Colors?.iconGray}
          style={styles.input}
          onFocus={() => setFocusedInput('name')}
          onBlur={() => setFocusedInput(null)}
          value={name}
          onChangeText={text => {
            setName(text);
            setErrors(prev => ({ ...prev, name: false }));
          }}
        />
      </View>

      <AppText Title={'Street Address'} style={styles.labletext} />

      <View
        style={[
          styles.inputBox,
          {
            borderColor: errors.street
              ? 'red'
              : focusedInput === 'street'
              ? Colors.primary
              : Colors.borderColor,
          },
        ]}
      >
        <TextInput
          placeholder="Brighton,London"
          placeholderTextColor={Colors?.iconGray}
          style={styles.input}
          onFocus={() => setFocusedInput('street')}
          onBlur={() => setFocusedInput(null)}
          value={street}
          onChangeText={text => {
            setStreet(text);
            setErrors(prev => ({ ...prev, street: false }));
          }}
        />
      </View>

      <AppText
        Title={'Post Code'}
        style={[styles.labletext, { marginTop: 15 }]}
      />

      <View
        style={[
          styles.inputBox,
          {
            borderColor:
              errors.postcode || error
                ? 'red'
                : focusedInput === 'postcode'
                ? Colors.primary
                : Colors.borderColor,
          },
        ]}
      >
        <TextInput
          placeholder="Enter Postcode"
          placeholderTextColor={Colors?.iconGray}
          value={postcode}
          onChangeText={handlePostcodeChange}
          style={styles.input}
          onFocus={() => setFocusedInput('postcode')}
          onBlur={() => setFocusedInput(null)}
        />
        {loading && <ActivityIndicator size="small" color={Colors?.primary} />}
      </View>

      {!!error && (
        <AppText
          Title={error}
          animation="zoomIn"
          duration={100}
          style={{ color: 'red', marginTop: 5, marginLeft: 10 }}
        />
      )}

      <View style={styles.row}>
        <View>
          <AppText
            Title={'City'}
            style={[styles.labletext, { marginTop: 15 }]}
          />
          <View
            style={[
              styles.readBox,
              { borderColor: errors.city ? 'red' : Colors.borderColor },
            ]}
          >
            <Text
              style={[
                styles.readText,
                { color: city ? Colors?.black : Colors?.iconGray },
              ]}
            >
              {city || 'City'}
            </Text>
          </View>
        </View>

        <View>
          <AppText
            Title={'State'}
            style={[styles.labletext, { marginTop: 20 }]}
          />
          <View
            style={[
              styles.readBox,
              { borderColor: errors.state ? 'red' : Colors.borderColor },
            ]}
          >
            <Text
              style={[
                styles.readText,
                { color: stateName ? Colors?.black : Colors?.iconGray },
              ]}
            >
              {stateName || 'State'}
            </Text>
          </View>
        </View>
      </View>
      <AppText
        Title={'Save address as'}
        style={{
          color: '#626470',
          fontFamily: Fonts?.Jakarta400,
          fontSize: rf(11),
          marginTop: 14,
        }}
      />
      <View style={styles.rowContainerr}>
        {['Home', 'Office', 'Other'].map(item => {
          const isSelected = selectedType === item;

          return (
            <TouchableOpacity
              key={item}
              onPress={() => setSelectedType(item)}
              style={[
                styles.containerForhome,
                {
                  borderColor: isSelected ? Colors.primary : '#ccc',
                  borderWidth: 1,
                },
              ]}
            >
              <AppText
                Title={item}
                style={[
                  styles.defauladdrestext,
                  {
                    color: isSelected ? '#000' : '#999',
                  },
                ]}
              />
            </TouchableOpacity>
          );
        })}
      </View>
      {selectedType === 'Other' && (
        <View
          style={[
            styles.inputBox,
            {
              marginTop: 10,
              borderColor: errors.otherLabel ? 'red' : Colors.borderColor,
            },
          ]}
        >
          <TextInput
            placeholder="Enter custom label (e.g. Friend Home)"
            placeholderTextColor={Colors?.iconGray}
            style={styles.input}
            value={otherLabel}
            onChangeText={text => {
              setOtherLabel(text);
              setErrors(prev => ({ ...prev, otherLabel: false }));
            }}
          />
        </View>
      )}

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
        title={'Add Address'}
        style={styles?.primaybutton}
        onPress={() => handleAddAddress()}
        loading={addnewAddresloading}
      />
    </MainContainer>
  );
};

export default Addnewaddress;

const styles = StyleSheet.create({
  primaybutton: {
    marginTop: 20,
    marginBottom: 30,
  },

  containerForhome: {
    borderWidth: 1,
    borderColor: Colors?.primary,
    borderRadius: 100,
    backgroundColor: Colors?.white,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 10,
  },
  rowContainerr: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
  },
  defauladdrestext: {
    color: Colors?.iconGray,
    fontFamily: Fonts?.Jakarta600,
    fontSize: rf(12),
  },
  labletext: {
    color: Colors?.black,
    fontSize: rf(13),
    fontFamily: Fonts?.Jakarta600,
    marginTop: 15,
  },
  searchBox: {
    borderWidth: 1,
    borderColor: Colors?.borderColor,
    marginTop: 20,
    padding: 12,
    borderRadius: 100,
    backgroundColor: Colors?.white,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchText: {
    color: Colors?.iconGray,
    fontSize: rf(16),
    fontFamily: Fonts?.Jakarta400,
    marginLeft: 10,
  },
  orImage: {
    width: wp(87),
    alignSelf: 'center',
    marginVertical: 10,
    height: 20,
  },
  inputBox: {
    borderWidth: 1,
    marginTop: 8,
    // padding: 12,
    height: wp(11),
    borderRadius: 100,
    flexDirection: 'row',
    paddingHorizontal: wp(4),
    alignItems: 'center',
    backgroundColor: Colors?.white,
  },
  input: {
    flex: 1,
    fontSize: rf(12),
    fontFamily: Fonts?.Jakarta500,
    color: Colors?.black,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  readBox: {
    borderWidth: 1,
    marginTop: 10,
    padding: 12,
    borderRadius: 100,
    width: wp(44),
    backgroundColor: Colors?.white,
  },
  readText: {
    fontSize: rf(13),
    fontFamily: Fonts?.Jakarta500,
  },
});
