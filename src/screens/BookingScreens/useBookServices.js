import { useState, useCallback } from 'react';
import { Alert, Vibration } from 'react-native';
import useApi from '../../hooks/useApi';
import { AddToCart, updateCartQty } from '../../services/userService';
import { triggerHaptic } from '../../utils/haptics';
const useBookServices = ({ ID, refetch, onShowToast, naviagteddata }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [qty, setQty] = useState({});
  console.log(naviagteddata, 'trqwyefhqgdv');
  const [loadingId, setLoadingId] = useState(null);

  const { request } = useApi(AddToCart);
  const { request: updateQtyRequest } = useApi(updateCartQty);

  const handleSubmit = async (childItem, parentItem) => {
    console.log(childItem, 'booking payload');
    if (loadingId) return;

    try {
      setLoadingId(childItem?._id);

      const payload = {
        type: 'BOOKING',
        subType: ID?.name,
        serviceId: ID?._id,
        category: parentItem?.name,
        name: childItem?.name,
        serviceType: naviagteddata?.name,
        quantity: 1,
        unitPrice: ID?.unitPrice,
        attributes: {
          categoryType: parentItem?.name,
          subType: childItem?.name,
        },
      };
      console.log(payload, 'trqwyefhqgdv');

      const res = await request(payload);

      if (res?.success) {
        setQty(prev => ({
          ...prev,
          [childItem?._id]: 1,
        }));
        refetch();
        onShowToast?.(res?.data?.message || 'Success 🎉');
        triggerHaptic('notificationSuccess');
      } else {
        onShowToast?.(res?.data?.message || 'Something went wrong');
      }
    } catch (e) {
      Alert.alert('Error', 'API failed');
      onShowToast?.('Network error ⚠️');
    } finally {
      setLoadingId(null);
    }
  };

  const handlePress = useCallback(index => {
    setActiveIndex(prev => (prev === index ? null : index));
  }, []);

  const handleIncrease = async id => {
    if (loadingId) return;

    try {
      setLoadingId(id);

      const res = await updateQtyRequest(id, 'INCREMENT');

      if (res?.success) {
        setQty(prev => ({
          ...prev,
          [id]: (prev[id] || 0) + 1,
        }));
      } else {
        Alert.alert(res?.message || 'Failed to increase');
      }
    } catch (e) {
      Alert.alert('Error', 'Increase failed');
    } finally {
      setLoadingId(null);
    }
  };

  const handleDecrease = async id => {
    if (loadingId) return;

    try {
      setLoadingId(id);

      const res = await updateQtyRequest(id, 'DECREMENT');

      if (res?.success) {
        setQty(prev => {
          const current = prev[id] || 0;

          if (current <= 1) {
            const updated = { ...prev };
            delete updated[id];
            return updated;
          }

          return {
            ...prev,
            [id]: current - 1,
          };
        });
      } else {
        Alert.alert(res?.message || 'Failed to decrease');
      }
    } catch (e) {
      Alert.alert('Error', 'Decrease failed');
    } finally {
      setLoadingId(null);
    }
  };

  return {
    activeIndex,
    qty,
    loadingId,
    handlePress,
    handleSubmit,
    handleIncrease,
    handleDecrease,
  };
};

export default useBookServices;
