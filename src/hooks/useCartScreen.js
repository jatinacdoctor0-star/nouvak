import { useCallback, useState } from 'react';
import { Alert } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import {
  getMyAddress,
  getMyCart,
  adddefault,
  addressdelete,
} from '../services/userService';

const useCartScreen = () => {
  const navigation = useNavigation();

  const [cartData, setCartData] = useState(null);
  const [loadingCart, setLoadingCart] = useState(false);

  const [defaultAddress, setDefaultAddress] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  const [selectedIndex, setSelectedIndex] = useState(null);
  const [defaultLoading, setDefaultLoading] = useState(null);

  // 🛒 Load Cart
  const refreshCart = () => {
    loadCart();
  };

  const loadCart = async () => {
    setLoadingCart(true);
    try {
      const res = await getMyCart();

      if (res?.success) {
        setCartData(res?.data?.data ?? { services: [] });
      } else {
        setCartData({ services: [] });
      }
    } catch (err) {
      console.log('Cart API Error:', err);
      setCartData({ services: [] });
    } finally {
      setLoadingCart(false);
    }
  };
  const [AddressLoading, setAddressLoading] = useState(false);
  // 📍 Get Address
  const getAddress = async () => {
    setAddressLoading(true);
    try {
      const res = await getMyAddress();

      if (res?.success) {
        if (res?.data?.error === 'No addresses found for this user') {
          navigation.navigate('Addnewaddress');
        } else {
          setDefaultAddress(res?.data);
        }
      }
    } catch (err) {
      console.log('Address API Error:', err);
    } finally {
      setAddressLoading(false);
    }
  };

  // 🔄 Screen Focus
  useFocusEffect(
    useCallback(() => {
      loadCart();
      getAddress();
    }, []),
  );

  // ⭐ Set Default Address
  const handleDefaultAddress = async (id, index) => {
    setDefaultLoading(index);
    try {
      const res = await adddefault(id);
      if (res?.success) {
        getAddress();
        setModalVisible(false);
      } else {
        Alert.alert(res?.message);
      }
    } catch (error) {
      Alert.alert(error?.message);
    } finally {
      setDefaultLoading(null);
    }
  };
  const [AddressDeleetLoading, setAddressDeleetLoading] = useState(null);
  const handledelete = async (id, index) => {
    setAddressDeleetLoading(index);
    try {
      const res = await addressdelete(id);
      console.log(res, 'delete hua data');
      if (res?.success === true) {
        getAddress();
      }
    } catch (error) {
      Alert?.alert(error?.message);
    } finally {
      setAddressDeleetLoading(null);
    }
  };
  return {
    // state
    cartData,
    loadingCart,
    defaultAddress,
    modalVisible,
    selectedIndex,
    defaultLoading,
    AddressDeleetLoading,
    // actions
    setModalVisible,
    setSelectedIndex,
    handleDefaultAddress,
    navigation,
    refreshCart,
    handledelete,
    AddressLoading,
  };
};

export default useCartScreen;
