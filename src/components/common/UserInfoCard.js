import React, { memo } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import AppText from '../atoms/AppText';
import Colors from '../../constants/Colors';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';

const UserInfoCard = ({ AddressData = [], onChangePress }) => {
  // ✅ Get first address safely
  // ✅ Get default address from array
  const address = AddressData?.data?.find(item => item?.isDefault === true);

  console.log(address, '==== default address');
  return (
    <View style={styles.container}>
      {/* Top Row */}
      <View style={styles.row}>
        <View style={[styles.box, styles.borderRight]}>
          <AppText Title="Name" style={styles.label} />
          <AppText Title={address?.ownerName || 'N/A'} style={styles.value} />
        </View>

        <View style={styles.box}>
          <AppText Title="Phone Number" style={styles.label} />
          <AppText
            Title={`+44 ${AddressData?.phoneNumber}` || 'N/A'}
            style={styles.value}
          />
        </View>
      </View>

      {/* Address Section */}
      <View style={styles.addressRow}>
        <View style={styles.addressContainer}>
          {address ? (
            <>
              <AppText Title={address?.street || 'N/A'} style={styles.street} />

              <AppText
                Title={`${address?.house || ''} ${address?.street || ''} ${
                  address?.city || ''
                }  ${address?.zipcode || ''}`}
                style={styles.fullAddress}
              />
            </>
          ) : (
            <AppText Title="No Address Found" style={styles.fullAddress} />
          )}
        </View>

        <TouchableOpacity style={styles.button} onPress={onChangePress}>
          <AppText Title="Change" style={styles.buttonText} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default memo(UserInfoCard);

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 15,
    marginVertical: 15,
    borderWidth: 1,
    borderColor: '#E3EFFF',
    paddingHorizontal: 15,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E3EFFF',
  },

  box: {
    flex: 1,
    paddingHorizontal: 15,
    paddingVertical: 15,
  },

  borderRight: {
    borderRightWidth: 1,
    borderRightColor: '#E3EFFF',
  },

  label: {
    color: '#728293',
    fontSize: rf(13),
    fontFamily: Fonts.Jakarta400,
  },

  value: {
    color: Colors.text,
    fontSize: rf(15),
    marginTop: 6,
    fontFamily: Fonts.Jakarta500,
  },

  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
  },

  addressContainer: {
    marginLeft: 10,
    width: wp(55),
  },

  street: {
    color: Colors.black,
    fontFamily: Fonts.Jakarta600,
    fontSize: rf(14),
  },

  fullAddress: {
    color: '#728293',
    fontSize: rf(13),
    fontFamily: Fonts.Jakarta400,
    marginTop: 4,
  },

  button: {
    borderWidth: 1,
    borderColor: Colors.primary,
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 6,
  },

  buttonText: {
    color: Colors.primary,
    fontSize: rf(12),
    fontFamily: Fonts.Jakarta600,
  },
});
