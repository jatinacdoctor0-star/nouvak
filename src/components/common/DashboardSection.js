import React from 'react';
import { View, FlatList, TouchableOpacity, Image, Alert } from 'react-native';
import AppText from '../atoms/AppText'; // adjust path
import { Fonts } from '../../constants/Fonts'; // adjust path
import Colors from '../../constants/Colors'; // adjust path
import { rf, wp } from '../../utils/Responvie'; // adjust path
import * as Animatable from 'react-native-animatable';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const DashboardSection = ({ data = [] }) => {
  const navigation = useNavigation();
  console.log(data, '-asdsadasdasdasdas*');
  const renderSection = ({ item }) => {
    return (
      <>
        <TouchableOpacity
          onPress={() => {
            // console.log(item, '88888888888888888');/

            if (data?.section === 'BOOKING') {
              navigation.navigate('Bookingscreen', item?.service);
            } else if (data?.section === 'REQUEST') {
              if (item?.name === 'New AC & Heat Pump') {
                Alert?.alert(
                  '🚀 This feature is currently under development. Stay tuned!',
                );
              } else if (item?.name === 'AMC') {
                navigation.navigate('AMCRequestquote', item);
              } else {
                navigation.navigate('Requestaquote', item);
                console.log(item, 'poiuy');
              }
            } else {
              Alert?.alert(
                '🚀 This feature is currently under development. Stay tuned!',
              );
            }
          }}
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Animatable.Image
            animation={'flipInX'}
            source={{ uri: item?.iconUrl }}
            style={{ width: wp(14), height: wp(14) }}
          />
          <AppText
            animation={'flipInY'}
            Title={item?.name}
            style={{
              color: Colors?.text,
              fontSize: rf(12),
              fontFamily: Fonts?.Jakarta500,
              marginTop: 10,
              textAlign: 'center',
            }}
          />
        </TouchableOpacity>
      </>
      // </View>
    );
    // } else {

    // utills code
    //   return (
    //     <LinearGradient
    //       colors={['#ecd5d0ff', '#ede3dbff', '#b9d4e7ff']}
    //       style={{
    //         // paddingVertical: 5,
    //         // paddingBottom: 100,
    //         // paddingHorizontal: 15,
    //         marginTop: 10,
    //         borderRadius: 16,
    //       }}
    //     >
    //       <View style={{ backgroundColor: 'transparent', paddingBottom: 10 }}>
    //         <AppText
    //           animation={'fadeInLeft'}
    //           Title={item?.title}
    //           style={{
    //             color: Colors?.text,
    //             fontSize: rf(15),
    //             fontFamily: Fonts?.Jakarta600,
    //             marginLeft: 15,
    //             marginTop: 5,
    //           }}
    //         />
    //         <FlatList
    //           data={item?.items}
    //           numColumns={4}
    //           keyExtractor={(item, index) => index.toString()}
    //           renderItem={renderUtiles}
    //           columnWrapperStyle={{
    //             justifyContent: 'space-evenly',
    //             marginTop: 10,
    //             marginBottom: 10,
    //             marginHorizontal: 10,
    //           }}
    //         />
    //       </View>
    //     </LinearGradient>
    //   );
    // }
  };

  return (
    <View
      style={{
        backgroundColor: Colors?.white,
        paddingVertical: 7,

        // paddingHorizontal: 15,
        marginTop: 15,
        borderRadius: 16,
      }}
    >
      <AppText
        animation={'fadeInLeft'}
        Title={data?.title}
        style={{
          color: Colors?.text,
          fontSize: rf(15),
          marginLeft: 15,
          fontFamily: Fonts?.Jakarta600,
        }}
      />
      <FlatList
        data={data?.items}
        renderItem={renderSection}
        numColumns={3}
        keyExtractor={(item, index) => index.toString()}
        columnWrapperStyle={{
          justifyContent: 'space-between',
          marginTop: 15,
          marginBottom: 10,
        }}
      />
    </View>
  );
};

export default DashboardSection;
