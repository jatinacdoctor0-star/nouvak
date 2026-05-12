import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useCallback, useState } from 'react';
import MainContainer from '../../components/common/MainContainer';
import Header from '../../components/atoms/Header';
import useHomeApi from '../../hooks/useHomeApi';
import Colors from '../../constants/Colors';
import AutoSlider from '../../components/common/AutoSlider';
import Howitworks from '../../components/common/Howitworks';
import SelectBookservices from '../../components/common/SelectBookservices';
import ShortsPlayer from '../../components/molecules/ShortsPlayer';
import useApi from '../../hooks/useApi';
import { AddToCart, getMyCart } from '../../services/userService';
import FloatingCart from '../../components/molecules/FloatingCart';
import UnderCart from '../../components/molecules/UnderCart';
import { useFocusEffect } from '@react-navigation/native';
import TopToast from '../../components/common/TopToast';
import Userdescription from '../../components/templates/Userdescription';
const Bookingscreen = ({ route }) => {
  const NaigatedData = route?.params;
  console.log(NaigatedData, 'jatin');
  const [CartData, setCartData] = useState([]);

  const { data, loading, error, refetch } = useHomeApi(
    NaigatedData?.name?.toUpperCase(),
  );

  useFocusEffect(
    useCallback(() => {
      loadCart();
    }, []),
  );

  const loadCart = async () => {
    try {
      const res = await getMyCart();
      if (res?.success) {
        setCartData(res?.data?.data);
      } else {
        console.log('Cart Error:', res?.message);
      }
    } catch (err) {
      console.log('Cart API Error:', err);
    }
  };
  // 🔥 Total services count
  const getTotalServices = services => {
    return services?.reduce((total, service) => {
      return total + (service?.items?.length || 0);
    }, 0);
  };
  const [toast, setToast] = useState({
    visible: false,
    message: '',
  });

  const showToast = message => {
    setToast({
      visible: true,
      message,
    });
  };
  console.log(data, 'asdfghjkl;asdfghjkl;sdfghjkl;');
  const totalServices = getTotalServices(CartData?.services);
  return (
    <>
      <MainContainer>
        <Header title={NaigatedData?.name} />
        {loading ? (
          <View
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
          >
            <ActivityIndicator color={Colors?.primary} size={'large'} />
          </View>
        ) : (
          <>
            <TopToast
              message={toast.message}
              visible={toast.visible}
              onHide={() => setToast(prev => ({ ...prev, visible: false }))}
            />
            <FlatList
              data={data}
              renderItem={({ item, index }) => {
                if (item?.section === 'TOP') {
                  return <AutoSlider Data={item?.items} />;
                }
                if (item?.section === 'MIDDLE') {
                  return <Howitworks data={item?.items} />;
                }
                if (item?.type === 'SERVICE_TYPE') {
                  return (
                    <SelectBookservices
                      data={item}
                      ID={NaigatedData}
                      refetch={loadCart}
                      onShowToast={showToast}
                      naviagteddata={NaigatedData}
                    />
                  );
                }
              }}
            />
          </>
        )}
        {/* <FloatingCart />
         */}
        <Userdescription />
      </MainContainer>
      <UnderCart totalServices={totalServices} data={CartData} />
    </>
  );
};

export default Bookingscreen;

const styles = StyleSheet.create({});
