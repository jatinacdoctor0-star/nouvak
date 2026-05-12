import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Colors from '../../constants/Colors';
import AppText from '../atoms/AppText';
import { rf } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';

const Cancilationpolicy = () => {
  return (
    <View
      style={{
        backgroundColor: Colors?.white,
        paddingVertical: 10,
        borderRadius: 16,
        marginTop: 15,
        paddingHorizontal: 12,
      }}
    >
      <AppText
        Title={'Cancellation policy'}
        style={{
          color: Colors?.black,
          fontSize: rf(13),
          fontFamily: Fonts?.Jakarta500,
        }}
      />
      <View
        style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}
      >
        <Image
          source={require('../../assets/Images/time.png')}
          style={{ width: 18, height: 18 }}
        />
        <AppText
          Title={
            'Orders cannot be cancelled within 2 hours of the scheduled service time.'
          }
          style={{
            marginLeft: 8,
            color: Colors?.labelColor,
            fontSize: rf(11),
            fontFamily: Fonts?.Jakarta400,
          }}
        />
      </View>
      <View
        style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}
      >
        <Image
          source={require('../../assets/Images/euro.png')}
          style={{ width: 18, height: 18 }}
          resizeMode="contain"
        />
        <AppText
          Title={
            'In case of unexpected delays or issues, a refund will be provided.'
          }
          style={{
            marginLeft: 8,
            color: Colors?.labelColor,
            fontSize: rf(11),
            fontFamily: Fonts?.Jakarta400,
          }}
        />
      </View>
    </View>
  );
};

export default Cancilationpolicy;

const styles = StyleSheet.create({});
