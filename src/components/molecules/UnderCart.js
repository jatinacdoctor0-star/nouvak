import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import * as Animatable from 'react-native-animatable';
import Colors from '../../constants/Colors';
import AppText from '../atoms/AppText';
import { wp, rf } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import { useNavigation } from '@react-navigation/native';

const UnderCart = ({ totalServices = 0, data }) => {
  const navigation = useNavigation();
  if (!totalServices) return null;
  const handleViewCart = () => {
    navigation.navigate('ViewCart', data);
  };
  return (
    <Animatable.View
      animation={'slideInUp'}
      style={{
        backgroundColor: Colors?.white,
        borderWidth: 1,
        borderColor: Colors?.borderColor,
        position: 'absolute',
        bottom: wp(5),
        width: wp(95),
        borderRadius: 50,
        alignSelf: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 3,
        elevation: 4,
        padding: 7,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Image
          source={{
            uri: 'https://res.cloudinary.com/dfdszaroc/image/upload/v1774683846/Frame_6_gu3fr2.png',
          }}
          style={{
            width: wp(13),
            height: wp(13),
            resizeMode: 'contain',
          }}
        />
        <AppText
          style={{
            marginLeft: 8,
            fontSize: rf(13),
            fontFamily: Fonts?.Jakarta600,
            color: Colors?.text,
          }}
          Title={`You add ${totalServices} Service${
            totalServices > 1 ? 's' : ''
          }`}
        />
      </View>

      <TouchableOpacity
        onPress={() => handleViewCart()}
        style={{
          backgroundColor: Colors?.primary,
          height: wp(13),
          borderRadius: 50,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 20,
        }}
      >
        <AppText
          style={{
            color: Colors?.white,
            fontSize: rf(13),
            fontFamily: Fonts?.Jakarta600,
          }}
          Title={'View Cart'}
        />
        <AppText
          style={{
            color: Colors?.white,
            fontSize: rf(9),
            fontFamily: Fonts?.Jakarta400,
          }}
          Title={`${totalServices} Service${totalServices > 1 ? 's' : ''}`}
        />
      </TouchableOpacity>
    </Animatable.View>
  );
};

export default UnderCart;
