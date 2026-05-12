import React, { useState } from 'react';
import { View, TextInput, Image } from 'react-native';
import AppText from '../../atoms/AppText';
import Colors from '../../../constants/Colors';
import { styles } from './style';

const PhoneEmailInput = ({
  value,
  onChangeText = () => {}, // ✅ fallback to prevent error
  placeholder = 'Enter email or phone number',
  countryCode = '+44',
  icon,
  onBlur,
  isPhone,
}) => {
  const handleChange = text => {
    // ❌ Block if first character is 0 or +
    if (text.length === 1 && (text === '0' || text === '+')) {
      return;
    }

    // Optional: remove + or 0 if pasted at start
    if (text.startsWith('0') || text.startsWith('+')) {
      text = text.replace(/^[0+]+/, '');
    }

    onChangeText(text);
  };
  return (
    <View style={styles.container}>
      {/* ✅ Show Country Code only when phone */}
      {isPhone && (
        <View style={styles.codeContainer}>
          {icon && <Image source={icon} style={styles.icon} />}
          <AppText Title={` ${countryCode}`} style={styles.codeText} />
        </View>
      )}
      <View
        style={[
          styles.inputContainer,
          { marginLeft: isPhone ? 10 : 0, flex: 1 },
        ]}
      >
        <TextInput
          onBlur={onBlur}
          value={value}
          onChangeText={handleChange} // ✅ direct function
          placeholder={placeholder}
          placeholderTextColor={Colors?.borderColor}
          style={styles.input}
          keyboardType={isPhone ? 'phone-pad' : 'email-address'}
          autoCapitalize="none"
        />
      </View>
    </View>
  );
};

export default PhoneEmailInput;
