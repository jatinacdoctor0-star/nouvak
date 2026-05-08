// hooks/useBrand.js

import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { getBrandList } from '../services/userService'; // apna path yaha set karo

const GetBrand = () => {
  const [BrandListdata, setData] = useState([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getBrand();
  }, []);

  const getBrand = async () => {
    try {
      setLoading(true);

      const res = await getBrandList();

      if (res?.success === true) {
        const brandData = res?.data?.data || [];

        setData(brandData);
      } else {
        Alert.alert(res?.message || 'Something went wrong');
      }
    } catch (error) {
      Alert.alert(error?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return {
    BrandListdata,

    // loading,
    refreshBrand: getBrand(),
  };
};

export default GetBrand;
