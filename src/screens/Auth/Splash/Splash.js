import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { styles } from './Style';
import images from '../../../assets/Images/images';
import { rf, wp } from '../../../utils/Responvie';
import Colors from '../../../constants/Colors';
import * as Animatable from 'react-native-animatable';
import { useSplash } from '../../../hooks/useSplash';
const Splash = () => {
  useSplash();
  return (
    <View style={styles.Container}>
      <Animatable.Image
        animation={'fadeInDown'}
        source={images?.NouvakLogo}
        style={styles?.nouvakLogo}
        resizeMode="contain"
      />
      <Animatable.Image
        animation={'fadeInUp'}
        source={images?.Logo}
        style={styles?.logoStyle}
        resizeMode="contain"
      />
    </View>
  );
};

export default Splash;
