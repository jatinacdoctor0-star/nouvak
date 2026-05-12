import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import MainContainer from '../../../components/common/MainContainer';
import Header from '../../../components/atoms/Header';
import AppText from '../../../components/atoms/AppText';
import { styles } from './style';
import images from '../../../assets/Images/images';
import OTPInput from '../../../components/common/OTPInput';
import PrimaryButton from '../../../components/atoms/PrimaryButton';
import useOtp from './useOtp';
const Otp = ({ route }) => {
  const data = route?.params;

  const { otp, setOtp, handleSubmit, callApi, loading, error } = useOtp(data);

  return (
    <MainContainer>
      <Header />
      <AppText Title={'Verification code'} style={styles?.HeaderText} />
      <Image
        source={images?.handPhoneWithMessage}
        style={styles?.headphoneIcon}
      />
      <AppText Title={'Enter OTP to Verify'} style={styles?.EnterOtpverfiy} />
      <AppText
        Title={`We’ve sent a 4-digit code to +44 ${data?.value}`}
        style={styles?.fourDigitCode}
      />
      <OTPInput
        length={4}
        onChangeOTP={val => setOtp(val)}
        onComplete={val => {
          setOtp(val);
          handleSubmit(val);
        }}
      />
      {error ? <AppText Title={error} style={{ color: 'red' }} /> : null}

      <AppText Title={'1:20'} style={styles?.resendText} />
      <PrimaryButton
        loading={loading}
        disabled={otp.length !== 4}
        title={'Submit'}
        style={styles?.Submit}
        onPress={() => {
          if (otp.length === 4) {
            handleSubmit();
          }
        }}
      />
    </MainContainer>
  );
};

export default Otp;
