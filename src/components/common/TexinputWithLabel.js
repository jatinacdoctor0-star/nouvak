import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import React, { useState } from 'react';
import AppText from '../atoms/AppText';
import Colors from '../../constants/Colors';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import images from '../../assets/Images/images';

const TexinputWithLabel = ({
  Label,
  PlaceHolder,
  onChangeText,
  textInputValue,
  editVisible = false,
  marginTop,
  marginBottom,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  return (
    <View style={[{ marginTop: marginTop ?? 15, marginBottom }]}>
      <AppText
        Title={Label}
        style={{
          color: Colors?.text,
          fontSize: rf(12),
          fontFamily: Fonts?.Jakarta600,
        }}
      />
      <View
        style={[
          styles.inputBox,
          {
            borderColor: isFocused
              ? Colors?.primary // 👈 focus pe change
              : Colors?.iconGray,
          },
        ]}
      >
        <TextInput
          value={textInputValue}
          style={styles?.input}
          placeholder={PlaceHolder}
          placeholderTextColor={'#8E9097'}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)} // 👈
          onBlur={() => setIsFocused(false)}
        />
        {editVisible ? (
          <Image style={{ width: 20, height: 20 }} source={images?.editIcon} />
        ) : null}
      </View>
    </View>
  );
};

export default TexinputWithLabel;

const styles = StyleSheet.create({
  inputBox: {
    borderWidth: 1,
    marginTop: 8,
    // padding: 12,
    borderColor: Colors?.iconGray,
    height: wp(11),
    borderRadius: 10,
    flexDirection: 'row',
    paddingHorizontal: wp(4),
    alignItems: 'center',
    backgroundColor: Colors?.white,
  },
  input: {
    flex: 1,
    fontSize: rf(12),
    fontFamily: Fonts?.Jakarta500,
    color: Colors?.black,
  },
});
