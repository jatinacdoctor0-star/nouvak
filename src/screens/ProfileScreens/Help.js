import {
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import MainContainer from '../../components/common/MainContainer';
import AppText from '../../components/atoms/AppText';
import Header from '../../components/atoms/Header';
import { rf, wp } from '../../utils/Responvie';
import Colors from '../../constants/Colors';
import { Fonts } from '../../constants/Fonts';

const Help = () => {
  const makeCall = phoneNumber => {
    let url = `tel:${phoneNumber}`;

    Linking.openURL(url)
      .then(() => {
        console.log('Calling...');
      })
      .catch(err => {
        console.log('Error:', err);
      });
  };
  const sendEmail = () => {
    let email = 'info@nouvak.com';
    let subject = 'Support Request';
    let body = 'Hello, I need help regarding...';

    let url = `mailto:${email}?subject=${subject}&body=${body}`;

    Linking.openURL(url)
      .then(() => {
        console.log('Email opened');
      })
      .catch(err => {
        console.log('Error:', err);
      });
  };
  return (
    <MainContainer>
      <Header title={'help'} />
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Image
          source={{
            uri: 'https://res.cloudinary.com/dfdszaroc/image/upload/v1778072538/notifybell_lqbzwe.png',
          }}
          style={{ width: wp(50), height: wp(50) }}
        />
        <AppText
          Title={'Hello,'}
          style={{
            color: Colors?.text,
            fontSize: rf(14),
            fontFamily: Fonts?.Jakarta600,
            marginTop: 20,
          }}
        />

        <AppText
          Title={'How Can We Help You?,'}
          style={{
            color: Colors?.labelColor,
            fontSize: rf(14),
            fontFamily: Fonts?.Jakarta400,
            marginTop: 10,
          }}
        />
        <Pressable
          style={{
            backgroundColor: Colors?.white,
            borderWidth: 1,
            borderColor: '#BADCF0',
            borderRadius: 12,
            paddingVertical: 14,
            paddingHorizontal: 16,
            width: wp(90),
            marginTop: 20,
            flexDirection: 'row',
            alignItems: 'center',
          }}
          onPress={() => makeCall('+447304494047')}
        >
          <Image
            source={{
              uri: 'https://res.cloudinary.com/dfdszaroc/image/upload/v1778073032/Vector_ykoyrl.png',
            }}
            style={{ width: 23, height: 23 }}
            resizeMode="contain"
          />
          <AppText
            Title={'+44  73044 94047'}
            style={{
              color: Colors?.black,
              fontSize: rf(14),
              fontFamily: Fonts?.Jakarta400,
              marginLeft: 12,
            }}
          />
        </Pressable>
        <Pressable
          style={{
            backgroundColor: Colors?.white,
            borderWidth: 1,
            borderColor: '#BADCF0',
            borderRadius: 12,
            paddingVertical: 14,
            paddingHorizontal: 16,
            width: wp(90),
            marginTop: 20,
            flexDirection: 'row',
            alignItems: 'center',
          }}
          onPress={() => sendEmail()}
        >
          <Image
            source={{
              uri: 'https://res.cloudinary.com/dfdszaroc/image/upload/v1778073032/material-symbols_mail-rounded_ltcji2.png',
            }}
            style={{ width: 23, height: 23 }}
            resizeMode="contain"
          />
          <AppText
            Title={'info@nouvak.com'}
            style={{
              color: Colors?.black,
              fontSize: rf(14),
              fontFamily: Fonts?.Jakarta400,
              marginLeft: 12,
            }}
          />
        </Pressable>
      </View>
    </MainContainer>
  );
};

export default Help;

const styles = StyleSheet.create({});
