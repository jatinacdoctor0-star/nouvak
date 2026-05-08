// components/common/ImagePickerWithPreview.js

import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  Alert,
} from 'react-native';

import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

import { wp, rf } from '../../utils/Responvie';
import Colors from '../../constants/Colors';
import AppText from '../atoms/AppText';
import { Fonts } from '../../constants/Fonts';

const ImagePickerWithPreview = ({
  images = [],
  setImages,

  // CUSTOM FUNCTIONS
  onPickImage,
  onDeleteImage,

  multiple = true,
  showCamera = true,
  title = 'Upload Images',
}) => {
  // ================= GALLERY =================

  const openGallery = async () => {
    const options = {
      mediaType: 'photo',
      selectionLimit: multiple ? 0 : 1, // 0 = unlimited
      quality: 0.8,
    };

    launchImageLibrary(options, response => {
      if (response.didCancel) {
        return;
      }

      if (response.errorCode) {
        Alert.alert(response.errorMessage || 'Something went wrong');
        return;
      }

      const selectedAssets = response?.assets || [];

      // CUSTOM FUNCTION
      if (onPickImage) {
        onPickImage(selectedAssets);
        return;
      }

      // DEFAULT
      setImages(prev => [...prev, ...selectedAssets]);
    });
  };

  // ================= CAMERA =================

  const openCamera = async () => {
    const options = {
      mediaType: 'photo',
      quality: 0.8,
    };

    launchCamera(options, response => {
      if (response.didCancel) {
        return;
      }

      if (response.errorCode) {
        Alert.alert(response.errorMessage || 'Something went wrong');
        return;
      }

      const capturedImage = response?.assets?.[0];

      if (!capturedImage) {
        return;
      }

      // CUSTOM FUNCTION
      if (onPickImage) {
        onPickImage([capturedImage]);
        return;
      }

      // DEFAULT
      setImages(prev => [...prev, capturedImage]);
    });
  };

  const handlePickImage = () => {
    Alert.alert(
      'Select Image',
      'Choose Option',
      [
        {
          text: 'Camera',
          onPress: () => openCamera(),
        },
        {
          text: 'Gallery',
          onPress: () => openGallery(),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
      { cancelable: true },
    );
  };
  // ================= REMOVE IMAGE =================

  const handleRemove = index => {
    // CUSTOM DELETE
    if (onDeleteImage) {
      onDeleteImage(index);
      return;
    }

    // DEFAULT DELETE
    const updated = [...images];
    updated.splice(index, 1);

    setImages(updated);
  };

  return (
    <View style={{ marginTop: 15 }}>
      <AppText
        Title={title}
        style={{
          color: Colors?.text,
          fontSize: rf(12),
          //   marginTop: 15,
          fontFamily: Fonts?.Jakarta600,
        }}
      />

      <View
        style={{
          marginTop: 8,
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
        }}
      >
        {/* IMAGES */}

        {images?.map((item, index) => {
          return (
            <View
              key={index}
              style={{
                marginRight: 10,
                marginBottom: 10,
              }}
            >
              <Image
                source={{
                  uri: item?.uri,
                }}
                style={styles.image}
              />

              {/* REMOVE BUTTON */}

              <Pressable
                onPress={() => handleRemove(index)}
                style={styles.removeBtn}
              >
                <AppText
                  Title={'X'}
                  style={{
                    color: Colors.white,
                    fontSize: rf(10),
                  }}
                />
              </Pressable>
            </View>
          );
        })}

        {/* ADD MORE */}

        <Pressable
          onPress={handlePickImage}
          style={[
            styles.addImageContainer,
            {
              marginBottom: 10,
            },
          ]}
        >
          <Image
            source={{
              uri: 'https://res.cloudinary.com/dfdszaroc/image/upload/v1778223105/add_more_1_bjs2zr.png',
            }}
            style={styles.addImage}
          />
        </Pressable>
      </View>

      {/* CAMERA */}
    </View>
  );
};

export default ImagePickerWithPreview;

const styles = StyleSheet.create({
  image: {
    width: wp(28.7),
    height: wp(28.7),
    borderRadius: 12,
  },

  addImageContainer: {
    width: wp(28.7),
    height: wp(28.7),
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },

  addImage: {
    width: wp(28.7),
    height: wp(28.7),
    resizeMode: 'contain',
    borderRadius: 12,
  },

  removeBtn: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 20,
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
  },

  cameraBtn: {
    marginTop: 15,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: Colors.primary,
  },
});
