import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import AppText from '../atoms/AppText';
import Colors from '../../constants/Colors';
import { rf } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';

const PaymentSummary = ({ data }) => {
  // ✅ Safe calculations
  const { itemTotal = 0, discount = 0, grandTotal = 0, tax = {} } = data || {};

  const totalTax = useMemo(() => {
    return (tax?.vatAmount || 0) + (tax?.vatRate || 0);
  }, [tax]);

  const formattedDiscount = useMemo(() => {
    return discount > 0 ? `-£ ${discount}` : `£ ${discount}`;
  }, [discount]);

  return (
    <View
      style={{
        backgroundColor: Colors?.white,
        paddingTop: 10,
        borderRadius: 16,
        marginTop: 15,
      }}
    >
      <AppText
        Title={'Payment Summary'}
        style={{
          color: Colors?.black,
          fontSize: rf(13),
          fontFamily: Fonts?.Jakarta500,
          marginLeft: 10,
        }}
      />

      {/* Item Total */}
      <Row label="Item Total" value={`£ ${itemTotal}`} />

      {/* Discount */}
      <Row
        label="Item Discount"
        value={formattedDiscount}
        valueStyle={{ color: Colors?.primary }}
      />

      {/* Tax */}
      <Row label="Taxes and Fee" value={`£ ${totalTax}`} />

      {/* Total */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 9,
          paddingVertical: 10,
          borderTopWidth: 1,
          borderBottomWidth: 1,
          borderColor: '#E9F4FA',
          marginHorizontal: 10,
          marginBottom: 20,
          // backgroundColor: 'red',
        }}
      >
        <AppText
          Title={'Total'}
          style={{
            color: Colors?.black,
            fontSize: rf(14),
            fontFamily: Fonts?.Jakarta700,
          }}
        />
        <AppText
          Title={`£ ${grandTotal}`}
          style={{
            color: Colors?.black,
            fontSize: rf(14),
            fontFamily: Fonts?.Jakarta700,
          }}
        />
      </View>

      {/* Savings */}
      {discount > 0 && (
        <View
          style={{
            backgroundColor: '#F4DFFF',
            paddingVertical: 5,
            borderBottomLeftRadius: 16,
            borderBottomRightRadius: 16,
          }}
        >
          <AppText
            Title={`Yay! You have saved £${discount} on final bill`}
            style={{
              alignSelf: 'center',
              color: Colors?.primary,
              fontSize: rf(12),
              fontFamily: Fonts?.Jakarta500,
            }}
          />
        </View>
      )}
    </View>
  );
};

const Row = ({ label, value, valueStyle = {} }) => (
  <View
    style={{
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 12,
      marginHorizontal: 10,
    }}
  >
    <AppText
      Title={label}
      style={{
        color: Colors?.iconGray,
        fontSize: rf(13),
        fontFamily: Fonts?.Jakarta400,
      }}
    />
    <AppText
      Title={value}
      style={{
        color: Colors?.black,
        fontSize: rf(13),
        fontFamily: Fonts?.Jakarta600,
        ...valueStyle,
      }}
    />
  </View>
);

export default memo(PaymentSummary);
