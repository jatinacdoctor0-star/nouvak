import { FlatList, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { rf, wp } from '../../utils/Responvie';
import * as Animatable from 'react-native-animatable';

const SponsperComponets = ({ Data = [] }) => {
  const middleBanners = Data?.filter(item => item?.section === 'MIDDLE');

  return (
    <FlatList
      data={middleBanners}
      horizontal={true}
      style={{ marginTop: 25 }}
      contentContainerStyle={{
        // width: '100%',
        flex: 1,
        justifyContent: 'space-between',
      }}
      showsHorizontalScrollIndicator={false}
      renderItem={({ item, index }) => {
        return (
          <View>
            <Animatable.Image
              animation={
                index === 0
                  ? 'fadeInLeft'
                  : index === 1
                  ? 'fadeInRight'
                  : 'fadeInUp' // default (optional)
              }
              source={{ uri: item?.mediaUrl }}
              style={{ width: wp(45), height: wp(32.5) }}
              resizeMode="contain"
            />
          </View>
        );
      }}
    />
  );
};

export default SponsperComponets;

const styles = StyleSheet.create({});
