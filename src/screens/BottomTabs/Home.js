import {
  ActivityIndicator,
  FlatList,
  Image,
  Platform,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import MainContainer from '../../components/common/MainContainer';
import LocationHeader from '../../components/common/LocationHeader';
import useApi from '../../hooks/useApi';
import { GetHome, getMyCart, testCart } from '../../services/userService';
import { Text, View } from 'react-native-animatable';
import AutoSlider from '../../components/common/AutoSlider';
import useHomeApi from '../../hooks/useHomeApi';
import Colors from '../../constants/Colors';
import AppText from '../../components/atoms/AppText';
import { hp, rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import DashboardSection from '../../components/common/DashboardSection';
import LocationScreen from '../../components/molecules/LocationScreen';
import { useLocation } from '../../context/LocationContext';
import * as Animatable from 'react-native-animatable';
import SponsperComponets from '../../components/common/SponsperComponets';
import UtilisComponets from '../../components/common/UtilisComponets';
import StaticImage from '../../components/common/StaticImage';
import Bottomimages from '../../components/common/Bottomimages';
import Featurepoducts from '../../components/common/Featurepoducts';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import FloatingCart from '../../components/molecules/FloatingCart';
import Geolocation from '@react-native-community/geolocation';
const Home = () => {
  const navigation = useNavigation();
  const { selectedLocation } = useLocation();
  const [CartData, setCartData] = useState([]);
  const { data, loading, error, refetch } = useHomeApi('HOME');
  // const [isServiceable, setIsServiceable] = useState(true);

  // const [apiError, setApiError] = useState('');
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    if (error) {
      setApiError(error?.message || 'Backend not working');
    }
  }, [error]);
  useEffect(() => {
    if (error) {
      setApiError(error?.message || 'Backend not working');
    }
  }, [error]);
  // location funtionalty
  useFocusEffect(
    useCallback(() => {
      loadCart();
    }, []),
  );
  console.log(error, '---');
  // console.log(isServiceable, '00000000');
  // const data = YOUR_OBJECT;

  const loadCart = async () => {
    const res = await getMyCart();

    if (res.success) {
      setCartData(res?.data?.data);
    } else {
      console.log('Error:', res.message);
    }
  };
  const getTotalServices = services => {
    return services?.reduce((total, service) => {
      return total + (service?.items?.length || 0);
    }, 0);
  };
  const totalServices = getTotalServices(CartData?.services);
  const { isServiceable } = useLocation();
  return (
    <>
      <MainContainer>
        <LocationHeader />

        {loading ? (
          <View
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
          >
            <ActivityIndicator color={Colors?.primary} size={'large'} />
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorTitle}>⚠️ Backend Not Working</Text>

            <Text style={styles.errorDesc}>
              Something went wrong on server (Error 502). Please try again.
            </Text>

            <TouchableOpacity style={styles.button} onPress={refetch}>
              <Text style={styles.buttonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {!isServiceable ? (
              <View style={styles.overlay}>
                <Text style={styles.title}>🚫 Not Service Area</Text>

                <Text style={styles.desc}>
                  Sorry, we currently serve only London area.
                </Text>

                <TouchableOpacity
                  style={styles.button}
                  onPress={() => {
                    navigation.navigate('LocationScreen');
                  }}
                >
                  <Text style={styles.buttonText}>Select Another Location</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <FlatList
                data={data}
                style={{ marginBottom: Platform?.OS === 'ios' ? 80 : 80 }}
                renderItem={({ item, index }) => {
                  // console.log(item, 'lllllllllllllllllll');
                  if (item?.section === 'TOP') {
                    return <AutoSlider Data={item?.items} />;
                  }
                  if (item?.type === 'DASHBOARD') {
                    // console.log(item, '=============');
                    return <DashboardSection data={item} />;
                  }
                  if (item?.type === 'UTILITIES') {
                    // console.log(item, '0000000');
                    return <UtilisComponets data={item} />;
                  }
                  if (item?.section === 'MIDDLE') {
                    // console.log(item, 'loi');
                    return <StaticImage data={item?.items} />;
                  }
                  if (item?.section === 'BOTTOM') {
                    // console.log(item, 'loi');
                    return <Bottomimages data={item?.items} />;
                  }
                  if (item?.type === 'PRODUCT_LIST') {
                    return <Featurepoducts data={item} />;
                  }
                }}
              />
            )}

            {/* <SponsperComponets Data={data?.banners} /> */}
          </>
        )}
      </MainContainer>
      {isServiceable ? (
        !loading ? (
          <FloatingCart data={CartData} />
        ) : null
      ) : null}
    </>
  );
};

export default Home;

const styles = StyleSheet.create({
  overlay: {
    // position: 'absolute',
    flex: 1,
    backgroundColor: Colors?.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    // zIndex: 999,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  desc: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
  button: {
    backgroundColor: Colors?.primary,
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: Colors?.background,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  errorDesc: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
});
