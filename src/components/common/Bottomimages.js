import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { wp } from '../../utils/Responvie';

const Bottomimages = ({ data }) => {
  // console.log(data, 'lio');
  const getImageHeight = index => {
    if (index === 0) return wp(46); // first image bada
    if (index === 1) return wp(36); // second medium
    if (index === 2) return wp(27); // third small
    return wp(50); // default
  };
  const matop = index => {
    if (index === 1 || index === 2) return 12;
    if (index === 0) return -10;
  };
  return (
    <View>
      <FlatList
        data={data}
        renderItem={({ item, index }) => {
          // console.log(item, 'loiu');
          return (
            <Image
              source={{ uri: item?.mediaUrl }}
              style={{
                marginTop: matop(index),
                width: '100%',
                height: getImageHeight(index),
                // backgroundColor: 'red',
              }}
            />
          );
        }}
      />
    </View>
  );
};

export default Bottomimages;

const styles = StyleSheet.create({});
