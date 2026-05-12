import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import AppText from '../atoms/AppText';
import Colors from '../../constants/Colors';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import PrimaryButton from '../atoms/PrimaryButton';
import * as Animatable from 'react-native-animatable';

const Featurepoducts = ({ data }) => {
  // console.log(data, 'feature proudcts');
  const getLimitedText = (text, limit = 20) => {
    if (!text) return '';

    if (text.length <= limit) return text;

    return text.substring(0, limit) + '...';
  };
  return (
    <View
      style={{
        marginTop: 10,
        backgroundColor: Colors?.background,
        paddingVertical: 7,
        borderRadius: 16,
      }}
    >
      <AppText
        animation={'fadeInLeft'}
        Title={data?.title}
        style={{
          color: Colors?.text,
          fontSize: rf(15),

          // marginLeft: 15,
          fontFamily: Fonts?.Jakarta600,
        }}
      />
      <FlatList
        style={{ paddingVertical: 10, paddingHorizontal: 5 }}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        data={data?.items}
        renderItem={({ item, index }) => {
          // console.log(item, 'item dor');
          return (
            <Animatable.View
              animation="slideInLeft"
              style={styles?.mainContainer}
            >
              <View
                style={{
                  // borderWidth: 1,
                  borderRadius: 12,
                  // borderColor: '#E8EFF6',
                  padding: 13,
                }}
              >
                <Image
                  source={{
                    uri:
                      item?.image ||
                      'https://res.cloudinary.com/dfdszaroc/image/upload/v1775898271/330px-Image_not_available_hsygza.png',
                  }}
                  resizeMode="contain"
                  style={{
                    width: wp(44),
                    height: wp(17.2),
                    // backgroundColor: 'red',
                    borderRadius: 6,
                  }}
                />
              </View>
              <View
                style={{
                  backgroundColor: '#E8E8E880',
                  alignSelf: 'flex-start',
                  marginVertical: 10,
                  paddingVertical: 3,
                  paddingHorizontal: 15,
                  borderRadius: 4,
                }}
              >
                <Text
                  style={{
                    color: '#6694C5',
                    fontSize: rf(10),
                    fontFamily: Fonts?.pop500,
                  }}
                >
                  Limited time deal
                </Text>
              </View>
              <AppText
                Title={getLimitedText(item?.name, 28)}
                style={styles?.labeltext}
              />
              <View
                style={{
                  flexDirection: 'row',
                  marginTop: 8,
                  alignItems: 'flex-end',
                }}
              >
                <AppText
                  Title={`£${item?.customerPrice}`}
                  style={{ fontSize: rf(15), fontFamily: Fonts?.Jakarta700 }}
                />
                <AppText
                  Title={`£${item?.mrp}`}
                  style={{
                    fontSize: rf(11),
                    fontFamily: Fonts?.Jakarta500,
                    color: '#090E1D99',
                    textDecorationLine: 'line-through',
                    marginLeft: 8,
                  }}
                />
              </View>
              <TouchableOpacity
                onPress={() => {
                  Alert?.alert(
                    '🚀 This feature is currently under development. Stay tuned!',
                  );
                }}
                style={{
                  borderRadius: 45,
                  paddingVertical: 10,
                  backgroundColor: Colors?.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                  width: wp(30),
                  alignSelf: 'center',
                  marginTop: 15,
                }}
              >
                <AppText
                  Title={'Buy Now'}
                  style={{
                    color: 'white',
                    fontSize: rf(12),
                    fontFamily: Fonts?.Jakarta500,
                  }}
                />
              </TouchableOpacity>
            </Animatable.View>
          );
        }}
      />
    </View>
  );
};

export default Featurepoducts;

const styles = StyleSheet.create({
  labeltext: {
    color: Colors?.text,
    fontSize: rf(13),
    fontFamily: Fonts?.Jakarta600,
    // width: wp(44),
    marginTop: 8,
  },
  mainContainer: {
    // borderWidth: 1,
    paddingHorizontal: 15,
    // alignItems: 'center',
    paddingVertical: 15,
    // borderColor: '#E8EFF6',
    backgroundColor: Colors?.white,
    borderRadius: 12,
    marginRight: 10,
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,

    // Android shadow
    elevation: 4,
  },
});
