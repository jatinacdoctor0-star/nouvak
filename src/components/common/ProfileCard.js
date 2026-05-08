import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import AppText from '../atoms/AppText';
import { Fonts } from '../../constants/Fonts';
import Colors from '../../constants/Colors';
import { rf, wp } from '../../utils/Responvie';
import * as Animatable from 'react-native-animatable';

const ProfileCard = ({
  name = 'Demo Name',
  phone = '+44 89198-19811',
  image,
  onPressProfile,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={onPressProfile}
      style={styles.container}
    >
      <Animatable.Image
        animation={'fadeInLeft'}
        source={image}
        // resizeMode="contain"

        style={styles.profileImage}
      />

      <Animatable.View animation={'fadeInRight'} style={styles.rightContainer}>
        <AppText Title={name} style={styles.name} />

        <View style={styles.phoneRow}>
          <Image
            source={require('../../assets/Images/callicon.png')}
            style={styles.icon}
            resizeMode="contain"
          />
          <AppText Title={phone} style={styles.phone} />
        </View>

        <View style={styles.profileRow}>
          <AppText Title={'Complete your profile'} style={styles.link} />
          <Image
            source={require('../../assets/Images/rightArrow.png')}
            style={styles.icon}
            resizeMode="contain"
          />
        </View>
      </Animatable.View>
    </TouchableOpacity>
  );
};

export default ProfileCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors?.white,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 10,
    marginTop: 10,
  },
  profileImage: {
    width: wp(25),
    height: wp(25),
    borderRadius: 12,
    // borderWidth: 1,
  },
  rightContainer: {
    marginLeft: 8,
    flex: 1,
  },
  name: {
    fontFamily: Fonts?.Jakarta600,
    color: Colors?.black,
    fontSize: rf(15),
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  phone: {
    color: '#5A5E68',
    fontSize: rf(13),
    fontFamily: Fonts?.Jakarta400,
    marginLeft: 5,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  link: {
    color: Colors?.primary,
    fontSize: rf(13),
    fontFamily: Fonts?.Jakarta600,
    marginRight: 5,
  },
  icon: {
    width: 20,
    height: 20,
  },
});
