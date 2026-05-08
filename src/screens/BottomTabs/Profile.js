import {
  Alert,
  FlatList,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import MainContainer from '../../components/common/MainContainer';
import LocationHeader from '../../components/common/LocationHeader';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Colors from '../../constants/Colors';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import AppText from '../../components/atoms/AppText';
import ProfileCard from '../../components/common/ProfileCard';
import StatsCard from '../../components/common/StatsCard';
import { profiledata } from '../../utils/Hardcodedata';
import * as Animatable from 'react-native-animatable';
import { getMyProfile } from '../../services/userService';
import images from '../../assets/Images/images';
import useProfile from '../../hooks/useProfile';
const Profile = () => {
  const navigation = useNavigation();
  const { profileData, loading, getProfileDetails } = useProfile();

  useFocusEffect(
    useCallback(() => {
      getProfileDetails();
    }, []),
  );
  const handleLogout = async () => {
    try {
      // 1. Clear user data
      await AsyncStorage.clear();

      // 2. Reset navigation
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    } catch (error) {
      console.log('Logout error:', error);
    }
  };
  const handlepress = item => {
    console.log(item, 'kkk');

    if (item?.screenname === 'Help') {
      navigation?.navigate('Help');
    } else if (item?.screenname === 'logout') {
      handleLogout();
    } else if (item?.screenname === 'manageaddress') {
      navigation?.navigate('ManageAddress');
    } else if (item?.screenname === 'Notification') {
      navigation?.navigate('Notification');
    } else {
      Alert.alert(
        '🚀 This feature is currently under development. Stay tuned!',
      );
    }
  };
  console.log(profileData, 'sdasdasdasd');
  return (
    <MainContainer>
      <LocationHeader />
      <ProfileCard
        name={profileData?.name || 'User Name'}
        phone={`${profileData?.countryCode} ${profileData?.phoneNumber}`}
        image={{
          uri:
            profileData?.profilePhoto ||
            'https://res.cloudinary.com/dfdszaroc/image/upload/v1778138000/user_tf9nts.png',
        }}
        onPressProfile={() => {
          navigation?.navigate('UpadteProfile');
        }}
      />
      {/* <StatsCard servicesCount={5} earnedAmount={120} /> */}
      <FlatList
        style={styles.list}
        data={profiledata}
        renderItem={({ item, index }) => {
          return (
            <Animatable.View
              animation={'fadeInLeft'}
              duration={300}
              delay={index * 100}
            >
              <TouchableOpacity
                onPress={() => handlepress(item)}
                style={styles.card}
              >
                <View style={styles.row}>
                  <Image
                    source={item?.image}
                    style={styles.icon}
                    resizeMode="contain"
                  />
                  <AppText Title={item?.label} style={styles.label} />
                </View>

                <Image
                  tintColor={Colors?.black}
                  source={item?.rightArrow}
                  style={styles.arrow}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </Animatable.View>
          );
        }}
      />
    </MainContainer>
  );
};

export default Profile;

const styles = StyleSheet.create({
  list: {
    marginBottom: Platform?.OS === 'ios' ? 80 : 80,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors?.white,
    marginTop: 12,
    padding: 10,
    paddingHorizontal: 15,
    borderRadius: 16,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  icon: {
    width: wp(8),
    height: wp(8),
  },

  label: {
    color: Colors?.black,
    fontSize: rf(13),
    fontFamily: Fonts?.Jakarta400,
    marginLeft: 10,
  },

  arrow: {
    width: wp(5),
    height: wp(5),
  },
});
