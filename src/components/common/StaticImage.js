import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { wp } from '../../utils/Responvie';

const StaticImage = ({ data }) => {
  console.log(data, 'loi');
  return (
    <View
      style={{ paddingVertical: 20, paddingHorizontal: 0, borderRadius: 16 }}
    >
      <Image
        source={{ uri: data[0]?.mediaUrl }}
        // resizeMode="contain"
        style={{ width: '100%', height: wp(32), alignSelf: 'center' }}
      />
    </View>
  );
};

export default StaticImage;

const styles = StyleSheet.create({});
