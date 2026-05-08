import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import MainContainer from '../../components/common/MainContainer';
import Header from '../../components/atoms/Header';
import { rf, wp } from '../../utils/Responvie';
import TexinputWithLabel from '../../components/common/TexinputWithLabel';
import ClickToOpenModal from '../../components/common/ClickToOpenModal';
import GenralModal from '../../components/common/GenralModal';
import { GenderData } from '../../utils/Hardcodedata';
import useProfile from '../../hooks/useProfile';
import Colors from '../../constants/Colors';
import { Fonts } from '../../constants/Fonts';
import AppText from '../../components/atoms/AppText';
import { AddressUpdate } from '../../services/userService';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import { useNavigation } from '@react-navigation/native';

const UpadteProfile = () => {
  const navigation = useNavigation();
  const [IsFocused, setIsFocused] = useState(false);
  const { profileData, loading } = useProfile();
  useEffect(() => {
    if (profileData) {
      SetGenderSelected(profileData?.gender || '');
      setName(profileData?.name || '');
      setEmail(profileData?.email || '');
      setnumber(
        `${profileData?.countryCode} ${profileData?.phoneNumber}` || '',
      );
    }
  }, [profileData]);
  console.log(profileData, '-----//--');
  const [Gendermodal, setGendermodal] = useState(false);
  const [GenderSelected, SetGenderSelected] = useState('');
  const [Name, setName] = useState('');
  const [Email, setEmail] = useState('');
  const [number, setnumber] = useState('');
  const [handleLoading, sethandleLoading] = useState(false);
  const payload = {
    name: Name,
    profilePhoto:
      'https://res.cloudinary.com/dfdszaroc/image/upload/v1778149439/closeup_view_raccoon_animal_underwater_funny_wallpaper_background_4k_hd_animals-3840x2160_wfcfax.jpg',
    gender: GenderSelected,
    email: Email,
  };
  console.log(payload, 'email;');
  const HandleSubmit = async () => {
    sethandleLoading(true);
    try {
      const res = await AddressUpdate(payload);
      console.log(res, 'liiiiii-----\\---');
      if (res?.success === true) {
        navigation?.goBack();
      } else {
        Alert?.alert(res?.data?.message);
      }
    } catch (error) {
    } finally {
      sethandleLoading(false);
    }
  };
  return (
    <MainContainer>
      <Header title={'Profile detail'} />

      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          alignSelf: 'center',
          marginTop: 35,
          //   backgroundColor: 'red',
        }}
      >
        <Image
          source={{
            uri:
              profileData?.profilePhoto ||
              'https://res.cloudinary.com/dfdszaroc/image/upload/v1778138000/user_tf9nts.png',
          }}
          style={{ width: wp(25), height: wp(25), borderRadius: 12 }}
        />
        <TouchableOpacity style={{ position: 'absolute', right: 0, bottom: 0 }}>
          <Image
            source={{
              uri: 'https://res.cloudinary.com/dfdszaroc/image/upload/v1778138247/Frame_629641_rdodjz.png',
            }}
            style={{ width: 30, height: 30 }}
          />
        </TouchableOpacity>
      </View>
      <TexinputWithLabel
        Label={'Name'}
        editVisible
        PlaceHolder={'Leo arthur'}
        textInputValue={Name}
        onChangeText={e => setName(e)}
      />

      <View style={{ marginTop: 15 }}>
        <AppText
          Title={'Mobile Number'}
          style={{
            color: Colors?.text,
            fontSize: rf(12),
            fontFamily: Fonts?.Jakarta600,
          }}
        />
        <View
          style={[
            styles.inputBox,
            {
              borderColor: IsFocused
                ? Colors?.primary // 👈 focus pe change
                : Colors?.iconGray,
            },
          ]}
        >
          <TextInput
            value={number}
            editable={false}
            style={styles?.input}
            placeholder={'+80855444'}
            placeholderTextColor={'#8E9097'}
          />
        </View>
      </View>

      <TexinputWithLabel
        editVisible
        textInputValue={Email}
        onChangeText={e => setEmail(e)}
        Label={'Email Address'}
        PlaceHolder={'Demo@gmail.com'}
      />
      <ClickToOpenModal
        Label={'Gender'}
        SelectData={GenderSelected}
        HandlePress={() => setGendermodal(true)}
      />
      <GenralModal
        visible={Gendermodal}
        onClose={() => setGendermodal(false)}
        ModalTitle={'Select Gender'}
        data={GenderData}
        onSelect={e => SetGenderSelected(e)}
      />
      <PrimaryButton
        title={'Update Profile'}
        onPress={HandleSubmit}
        style={styles?.button}
        loading={handleLoading}
      />
    </MainContainer>
  );
};

export default UpadteProfile;

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    bottom: 10,
    width: wp(90),
    alignSelf: 'center',
  },
  inputBox: {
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
