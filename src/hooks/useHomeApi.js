import { useCallback, useEffect, useState } from 'react';
import useApi from './useApi'; // tera existing hook
import { GetHome, getMyCart } from '../services/userService'; // apna API import
import { useFocusEffect } from '@react-navigation/native';

const useHomeApi = screen => {
  const { loading, request } = useApi(GetHome);

  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const getHomeData = async () => {
    try {
      const res = await request(screen);
      console.log(res, 'main response');
      if (res?.success) {
        setError(null);
        setData(res?.data?.data);
        console.log(res, '12345555');
      } else {
        setError(res?.message || 'Something went wrong');
      }
    } catch (err) {
      setError(err?.message || 'API Error');
      // setError('API Error');
      console.log('API ERROR-:', err);
    }
  };

  useEffect(() => {
    getHomeData();
  }, []);

  return {
    loading,
    data,
    error,
    refetch: getHomeData,

    // optional: manually call karne ke liye
  };
};

export default useHomeApi;
