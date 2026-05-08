import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Colors from '../../constants/Colors';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import AppText from '../atoms/AppText';
import images from '../../assets/Images/images';

const ClickToOpenModal = ({
  Label,
  SelectData,
  HandlePress,
  downarrowVisible,
  inputBoxStyle,
}) => {
  return (
    <View style={{ marginTop: 15 }}>
      <AppText
        Title={Label}
        style={{
          color: Colors?.text,
          fontSize: rf(12),
          fontFamily: Fonts?.Jakarta600,
        }}
      />
      <TouchableOpacity
        onPress={HandlePress}
        style={[styles?.inpputBox, inputBoxStyle]}
      >
        <AppText Title={SelectData} style={styles?.input} />
        {downarrowVisible === true ? (
          <Image source={images?.dwonarrow} style={{ width: 18, height: 18 }} />
        ) : null}
      </TouchableOpacity>
    </View>
  );
};

export default ClickToOpenModal;

const styles = StyleSheet.create({
  inpputBox: {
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
