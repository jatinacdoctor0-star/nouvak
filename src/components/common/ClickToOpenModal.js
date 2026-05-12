import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Colors from '../../constants/Colors';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import AppText from '../atoms/AppText';

const ClickToOpenModal = ({ Label, SelectData, HandlePress }) => {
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
      <TouchableOpacity onPress={HandlePress} style={styles?.inpputBox}>
        <AppText
          Title={SelectData ? SelectData : 'Select Any One'}
          style={styles?.input}
        />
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
