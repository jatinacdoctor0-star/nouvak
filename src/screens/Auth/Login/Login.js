import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import React, { useState } from 'react';
import MainContainer from '../../../components/common/MainContainer';
import AppText from '../../../components/atoms/AppText';
import { styles } from './Style';
import images from '../../../assets/Images/images';
import { hp, rf, wp } from '../../../utils/Responvie';
import Colors from '../../../constants/Colors';
import { Fonts } from '../../../constants/Fonts';
import PhoneEmailInput from '../../../components/common/PhoneInput/PhoneEmailInput';
import PrimaryButton from '../../../components/atoms/PrimaryButton';
import useLogin from '../../../hooks/useLogin';

const Login = () => {
  const {
    value,
    isPhone,
    touched,
    isValid,
    loading,
    error,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useLogin();
  return (
    <MainContainer>
      <AppText Title={'Welcome'} style={styles?.HeaderText} />
      <AppText Title={'Let’s Keep Your AC Healthy'} style={styles?.TtileText} />

      <Image source={images?.Handphone} style={styles?.headphoneIcon} />

      <AppText
        Title={'Enter your mobile number or email to continue'}
        style={styles?.Noramlextdesign}
      />

      <PhoneEmailInput
        value={value}
        onChangeText={handleChange}
        onBlur={handleBlur}
        countryCode="+44"
        isPhone={isPhone}
        icon={images?.LondonIcon}
      />

      {touched && !isValid && value.length > 0 && (
        <AppText
          Title={
            isPhone
              ? 'Enter valid 10 digit phone number'
              : 'Enter valid email address'
          }
          style={{ color: 'red' }}
        />
      )}

      {error ? <AppText Title={error} style={styles?.error} /> : null}

      <AppText
        Title={'Securing your personal information is our priority.'}
        style={styles?.labelText}
      />

      <PrimaryButton
        disabled={!isValid || loading}
        loading={loading}
        onPress={handleSubmit}
        style={{ marginTop: hp(5) }}
        title={'Get verification code'}
      />
    </MainContainer>
  );
};

export default Login;
