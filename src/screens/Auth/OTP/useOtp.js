import { useState } from 'react';
import { Alert, Keyboard } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { verifyOtp } from '../../../services/userService';
import useApi from '../../../hooks/useApi';
import AsyncStorage from '@react-native-async-storage/async-storage';
const useOtp = data => {
  console.log(data?.res?.data?.data?.userId, 'OTP===');
  const navigation = useNavigation();
  const [otp, setOtp] = useState('');
  //   const [error, setError] = useState('');
  const { loading, request, error } = useApi(verifyOtp);

  const callApi = async enteredOtp => {
    const payload = {
      userId: data?.res?.data?.data?.userId,
      otp: enteredOtp || otp,
    };

    const res = await request(payload);
    if (res?.success) {
      const accessToken = res?.data?.accessToken;
      const refreshToken = res?.data?.refreshToken;
      console.log(refreshToken, 'olde darta');
      try {
        console.log(res, 'resposne for OPT');
        await AsyncStorage.setItem('accessToken', accessToken);
        await AsyncStorage.setItem('refreshToken', refreshToken);
        //   navigation.replace('Home');

        navigation.reset({
          index: 0,
          routes: [{ name: 'BottomNavigation' }],
        });
        // Alert?.alert('9');
      } catch (e) {
        console.log('Storage Error', e);
      }
    }
  };

  const handleSubmit = enteredOtp => {
    Keyboard.dismiss();
    const finalOtp = enteredOtp || otp;

    if (finalOtp.length === 4) {
      callApi(finalOtp);
    }
  };

  return {
    otp,
    setOtp,
    handleSubmit,
    callApi,
    loading,
    error,
  };
};

export default useOtp;
