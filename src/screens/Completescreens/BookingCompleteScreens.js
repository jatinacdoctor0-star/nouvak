import { Image, StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import MainContainer from '../../components/common/MainContainer';
import Header from '../../components/atoms/Header';
import images from '../../assets/Images/images';
import { rf, wp } from '../../utils/Responvie';
import AppText from '../../components/atoms/AppText';
import Colors from '../../constants/Colors';
import { Fonts } from '../../constants/Fonts';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import { useNavigation } from '@react-navigation/native';

const BookingCompleteScreens = () => {
  const navigation = useNavigation();
  useEffect(() => {
    setTimeout(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'BottomNavigation' }],
      });
    }, 3000);
  }, []);

  return (
    <MainContainer>
      <Header title={'Booking Confirmation'} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Image
          source={images?.Doneicons}
          style={{ width: wp(25), height: wp(25) }}
        />
        <AppText
          Title={'Booking Successful!'}
          style={{
            color: Colors?.text,
            fontSize: rf(17),
            fontFamily: Fonts?.Jakarta700,
            marginVertical: 15,
          }}
        />
        <View
          style={{
            backgroundColor: Colors?.white,
            marginHorizontal: 20,
            padding: 15,
            borderRadius: 14,
          }}
        >
          <AppText
            Title={
              'Thank you for choosing us. Your booking has been confirmed, and our professional will get in touch with you very soon.'
            }
            style={{
              fontSize: rf(13),
              fontFamily: Fonts?.Pop400,
              color: Colors?.labelColor,
              alignItems: 'center',
              textAlign: 'center',
            }}
          />
        </View>
        <PrimaryButton
          title={'Home'}
          onPress={() => {
            // BottomNavigation
            navigation.reset({
              index: 0,
              routes: [{ name: 'BottomNavigation' }],
            });
          }}
          style={{ marginTop: 20, width: wp(45) }}
        />
      </View>
    </MainContainer>
  );
};

export default BookingCompleteScreens;

const styles = StyleSheet.create({});
