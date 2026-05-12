import { useState, useCallback } from 'react';
import { Alert } from 'react-native';
import { createEnquiry } from '../../services/userService';

const useCreateEnquiry = () => {
  const [loading, setLoading] = useState(false);

  const submitEnquiry = useCallback(async (payload, onSuccess) => {
    try {
      setLoading(true);

      const res = await createEnquiry(payload);

      if (res?.success) {
        onSuccess?.(res?.data);
      } else {
        Alert.alert('Error', res?.message || 'Something went wrong');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    submitEnquiry,
  };
};

export default useCreateEnquiry;
