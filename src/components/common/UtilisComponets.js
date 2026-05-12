import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import AppText from '../atoms/AppText';
import { rf, wp } from '../../utils/Responvie';
import Colors from '../../constants/Colors';
import { Fonts } from '../../constants/Fonts';
import * as Animatable from 'react-native-animatable';

const UtilisComponets = ({ data = [] }) => {
  // console.log(data, '-------------');
  const renderUtiles = ({ item }) => {
    return (
      <TouchableOpacity
        onPress={() => {
          Alert?.alert(
            '🚀 This feature is currently under development. Stay tuned!',
          );
        }}
        style={{
          // flex: 1,
          // width: wp(15),
          alignItems: 'center',
          // justifyContent: 'center',
          backgroundColor: '#FFFF',
          paddingVertical: 12,
          paddingHorizontal: 0,
          borderRadius: 16,
        }}
      >
        <Animatable.Image
          animation={'flipInX'}
          source={{ uri: item?.iconUrl }}
          style={{ width: wp(10), height: wp(10) }}
        />
        <AppText
          animation={'flipInY'}
          Title={item?.name}
          style={{
            color: Colors?.text,
            fontSize: rf(11),
            fontFamily: Fonts?.Jakarta600,
            marginTop: 10,
            textAlign: 'center',
            width: wp(20),
          }}
        />
      </TouchableOpacity>
    );
  };
  return (
    <LinearGradient
      colors={['#ecd5d0ff', '#ede3dbff', '#b9d4e7ff']}
      style={{
        // paddingVertical: 5,
        // paddingBottom: 100,
        // paddingHorizontal: 15,
        marginTop: 10,
        borderRadius: 16,
      }}
    >
      <View style={{ backgroundColor: 'transparent', paddingBottom: 10 }}>
        <AppText
          animation={'fadeInLeft'}
          Title={data?.title}
          style={{
            color: Colors?.text,
            fontSize: rf(15),
            fontFamily: Fonts?.Jakarta600,
            marginLeft: 15,
            marginTop: 5,
          }}
        />
        <FlatList
          data={data?.items}
          numColumns={4}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderUtiles}
          columnWrapperStyle={{
            justifyContent: 'space-evenly',
            marginTop: 10,
            marginBottom: 10,
            marginHorizontal: 10,
          }}
        />
      </View>
    </LinearGradient>

    // <FlatList
    //   data={data}
    //   renderItem={({ item, index }) => {
    //     console.log(item, '-=-=-=-=-=-==-=-=-=-=-=-');
    //     // return(
    //     //  <LinearGradient
    //     //   colors={['#ecd5d0ff', '#ede3dbff', '#b9d4e7ff']}
    //     //   style={{
    //     //     // paddingVertical: 5,
    //     //     // paddingBottom: 100,
    //     //     // paddingHorizontal: 15,
    //     //     marginTop: 10,
    //     //     borderRadius: 16,
    //     //   }}
    //     // >

    //     // </LinearGradient>
    //     // )
    //   }}
    // />
  );
};

export default UtilisComponets;

const styles = StyleSheet.create({});
