import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';

import useApi from '../hooks/useApi';
import { loginUser } from '../services/userService';
import { Alert, Keyboard } from 'react-native';
const useLogin = () => {
  const navigation = useNavigation();
  const [value, setValue] = useState('');
  const [isPhone, setIsPhone] = useState(false);
  const [touched, setTouched] = useState(false);
  // const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { loading, request } = useApi(loginUser);
  const handleChange = text => {
    setValue(text);

    if (/^[0-9]/.test(text)) {
      setIsPhone(true);
    } else {
      setIsPhone(false);
    }

    setError('');
  };

  const handleBlur = () => setTouched(true);

  // ✅ Validation
  const isValid = () => {
    if (isPhone) {
      return /^[0-9]{10}$/.test(value);
    } else {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }
  };

  // ✅ API CALL
  const handleSubmit = async () => {
    Keyboard.dismiss();
    if (!isValid()) {
      setError('Enter valid email or phone');
      return;
    }
    const payload = {
      countryCode: '+91',
      phoneNumber: value,
    };
    const res = await request(payload);
    if (res.success === true) {
      console.log('Success', res.data);

      navigation.navigate('Otp', {
        value,
        res,
      });
    } else {
      // Alert?.alert(res?.message);
    }
  };

  return {
    value,
    isPhone,
    touched,
    loading,
    error,
    isValid: isValid(),
    handleChange,
    handleBlur,
    handleSubmit,
  };
};

export default useLogin;
