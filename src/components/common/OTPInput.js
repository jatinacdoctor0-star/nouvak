import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Text,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import Colors from '../../constants/Colors';

const OTP_LENGTH = 6;

const OTPInput = ({
  length = OTP_LENGTH,
  onChangeOTP = () => {},
  onComplete = () => {},
}) => {
  const [otp, setOtp] = useState(Array(length).fill(''));
  const inputs = useRef([]);

  useEffect(() => {
    const otpValue = otp.join('');
    onChangeOTP(otpValue);
    if (otpValue.length === length && !otp.includes('')) {
      onComplete(otpValue);
    }
  }, [otp]);

  const handleChange = (text, index) => {
    if (/[^0-9]/.test(text)) return;

    let newOtp = [...otp];

    // Auto fill full OTP (paste case)
    if (text.length > 1) {
      const pasted = text.slice(0, length).split('');
      newOtp = pasted.concat(Array(length - pasted.length).fill(''));
      setOtp(newOtp);
      inputs.current[length - 1]?.focus();
      return;
    }

    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  //   const handleKeyPress = (e, index) => {
  //     if (e.nativeEvent.key === 'Backspace') {
  //       if (!otp[index] && index > 0) {
  //         inputs.current[index - 1]?.focus();
  //       }

  //       let newOtp = [...otp];
  //       newOtp[index] = '';
  //       setOtp(newOtp);
  //     }
  //   };
  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace') {
      let newOtp = [...otp];

      // Case 1: current box has value → clear and move cursor to previous
      if (otp[index]) {
        newOtp[index] = '';
        setOtp(newOtp);

        if (index > 0) {
          setTimeout(() => {
            inputs.current[index - 1]?.focus();
          }, 0);
        }
        return;
      }

      // Case 2: already empty → move to previous and clear that
      if (index > 0) {
        newOtp[index - 1] = '';
        setOtp(newOtp);

        setTimeout(() => {
          inputs.current[index - 1]?.focus();
        }, 0);
      }
    }
  };

  //   if (Platform.OS === 'web') return;

  //   const Clipboard = require('@react-native-clipboard/clipboard').default;
  //   const text = await Clipboard.getString();

  //   if (/^\d+$/.test(text)) {
  //     const pasted = text.slice(0, length).split('');
  //     const newOtp = pasted.concat(Array(length - pasted.length).fill(''));
  //     setOtp(newOtp);
  //     inputs.current[length - 1]?.focus();
  //   }
  // };
  return (
    // <TouchableOpacity activeOpacity={1} onPress={handlePaste}>
    <View style={styles.container}>
      {otp.map((digit, index) => (
        <TextInput
          key={index}
          ref={ref => (inputs.current[index] = ref)}
          value={digit}
          onChangeText={text => handleChange(text, index)}
          onKeyPress={e => handleKeyPress(e, index)}
          keyboardType="number-pad"
          maxLength={1}
          style={[
            styles.input,
            {
              borderColor: digit ? Colors?.labelColor : Colors?.borderColor,
            },
          ]}
          textAlign="center"
        />
      ))}
    </View>
    // </TouchableOpacity>
  );
};

export default OTPInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(8),
    marginTop: 21,
  },
  input: {
    width: wp(17),
    height: wp(13),
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 100,
    fontSize: rf(16),
    fontFamily: Fonts?.Jakarta600,
    color: Colors?.black,
  },
});
