import React from 'react';
import { View } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';

const AppLocationInput = ({
  placeholder = 'Enter location',
  onSelectLocation,
  containerStyle,
  inputStyle,
}) => {
  return (
    <View style={[{ flex: 1 }, containerStyle]}>
      <GooglePlacesAutocomplete
        placeholder={placeholder}
        fetchDetails={true}
        enablePoweredByContainer={false}
        onPress={(data, details = null) => {
          const locationData = {
            address: data?.description,
            lat: details?.geometry?.location?.lat,
            lng: details?.geometry?.location?.lng,
            details,
          };

          onSelectLocation && onSelectLocation(locationData);
        }}
        query={{
          key: 'AIzaSyAhiP6RSDdb6f0pUauBgmR6iFrVbudqnu8',
          language: 'en',
        }}
        styles={{
          textInput: {
            height: 50,
            borderColor: '#ccc',
            borderWidth: 1,
            paddingHorizontal: 10,
            borderRadius: 8,
            ...(inputStyle || {}),
          },
        }}
      />
    </View>
  );
};

export default AppLocationInput;
