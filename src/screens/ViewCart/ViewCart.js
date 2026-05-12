import {
  Alert,
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useCallback, useState } from 'react';
import MainContainer from '../../components/common/MainContainer';
import Header from '../../components/atoms/Header';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { checkout, getMyAddress, getMyCart } from '../../services/userService';
import Colors from '../../constants/Colors';
import { hp, rf, wp } from '../../utils/Responvie';
import AppText from '../../components/atoms/AppText';
import { Fonts } from '../../constants/Fonts';
import UserInfoCard from '../../components/common/UserInfoCard';
import images from '../../assets/Images/images';
import CartSection from '../../components/common/CartSection';
import ActionCard from '../../components/organisms/ActionCard';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import AddressModal from '../../components/templates/AddressModal';
import PaymentSummary from '../../components/templates/PaymentSummary';
import Cancilationpolicy from '../../components/templates/Cancilationpolicy';
import { adddefault } from '../../services/userService';
import useCartScreen from '../../hooks/useCartScreen';
import SlotBookingModal from '../../components/Modals/SlotBookingModal';
import { flatten } from 'react-native/types_generated/Libraries/StyleSheet/StyleSheetExports';
const ViewCart = ({ route }) => {
  const {
    cartData,
    loadingCart,
    defaultAddress,
    modalVisible,
    selectedIndex,
    defaultLoading,
    setModalVisible,
    setSelectedIndex,
    handleDefaultAddress,
    navigation,
    refreshCart,
    handledelete,
    AddressDeleetLoading,
  } = useCartScreen();
  const servicess = cartData?.services ?? [];
  const address = defaultAddress?.data?.find(item => item?.isDefault === true);
  const [datePickerModal, setdatePickerMOdal] = useState(false);
  const [Loading, setLoading] = useState(false);
  const hadnelcheckoput = async data => {
    setLoading(true);
    const payload = {
      addressId: address?._id,
      slot: data?.slot,
      date: data?.date,
    };
    console.log(payload, 'loi');
    try {
      const res = await checkout(payload);
      console.log(res, 'final response ,booking complete');
      if (res?.data?.success === true) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'BookingCompleteScreens' }],
        });
        setdatePickerMOdal(false);
      } else {
        Alert?.alert(res?.message);
      }
    } catch (error) {
      Alert?.alert('catch error', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainContainer>
      <Header title={'Your Cart'} />

      <UserInfoCard
        AddressData={defaultAddress}
        onChangePress={() => setModalVisible(true)}
      />

      <View>
        {servicess?.map((item, index) => (
          <CartSection
            key={index}
            category={item?.category}
            items={item?.items}
            loading={loadingCart}
            refetchcart={refreshCart}
          />
        ))}
      </View>

      <ActionCard
        title="Coupons"
        leftIcon={images.Discount}
        rightText="2 Offers"
        rightIcon={images.righticons}
        showAlert={true}
      />

      <AddressModal
        indexloading={defaultLoading}
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        data={defaultAddress}
        selectedIndex={selectedIndex}
        onSelect={(id, index) => handleDefaultAddress(id, index)}
        onAddNew={() => {
          navigation.navigate('Addnewaddress');
          setModalVisible(false);
        }}
        onDelete={(id, index) => handledelete(id, index)}
        deletloading={AddressDeleetLoading}
      />

      <PaymentSummary data={cartData} />
      <Cancilationpolicy />
      <PrimaryButton
        title={'Select Slot'}
        onPress={() => setdatePickerMOdal(true)}
        style={styles?.buton}
      />
      <SlotBookingModal
        AddressData={defaultAddress}
        loading={Loading}
        visible={datePickerModal}
        onClose={() => setdatePickerMOdal(false)}
        onProceed={data => hadnelcheckoput(data)}
      />
    </MainContainer>
  );
};

export default ViewCart;

const styles = StyleSheet.create({
  buton: {
    // position: 'absolute',
    marginTop: 20,
    width: wp(90),
    // bottom: 20,
    alignSelf: 'center',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)', // transparent dark
    justifyContent: 'flex-end',
  },

  modalContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    minHeight: 'auto',
    maxHeight: hp(50),
    paddingBottom: 25,
  },

  modalTitle: {
    fontSize: rf(13),
    // fontWeight: '600',
    fontFamily: Fonts?.Jakarta500,
  },
});
