import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import Colors from '../../constants/Colors';
import { Fonts } from '../../constants/Fonts';
import { rf } from '../../utils/Responvie';

const PrimaryButton = ({
  lightGray,
  title,
  onPress,
  loading = false,
  disabled = false,
  style,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.button,
        {
          backgroundColor:
            !disabled && !loading ? Colors.primary : Colors.borderColor,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={Colors.primary} size={30} />
      ) : (
        <Text allowFontScaling={false} style={styles.text}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default PrimaryButton;

const styles = StyleSheet.create({
  button: {
    borderRadius: 45,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  text: {
    color: Colors.background,
    fontSize: rf(16),
    fontFamily: Fonts.Jakarta600,
  },
});
