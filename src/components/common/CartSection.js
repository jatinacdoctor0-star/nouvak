import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import AppText from '../atoms/AppText';
import Colors from '../../constants/Colors';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import images from '../../assets/Images/images';
import { updateCartQty } from '../../services/userService';
import { triggerHaptic } from '../../utils/haptics';

const CartSection = ({ category, items = [], refetchcart }) => {
  const [localItems, setLocalItems] = useState(items);
  const [loadingId, setLoadingId] = useState(null);

  // Sync props → state
  useEffect(() => {
    setLocalItems(items);
  }, [items]);

  const formatText = useCallback(text => {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  }, []);

  const handleQtyChange = useCallback(
    async (id, action) => {
      if (!id) return;

      setLoadingId(id);

      // optimistic update
      setLocalItems(prev =>
        prev.map(item => {
          if (item._id !== id) return item;

          const newQty =
            action === 'INCREMENT'
              ? item.quantity + 1
              : Math.max(0, item.quantity - 1);

          return { ...item, quantity: newQty };
        }),
      );

      try {
        const res = await updateCartQty(id, action);

        if (!res?.success) {
          console.log('Update failed:', res?.message);
          refetchcart?.(); // rollback via fresh data
        } else {
          refetchcart?.(); // background sync
        }
      } catch (error) {
        console.log('API error:', error);
        refetchcart?.(); // rollback on crash
      } finally {
        triggerHaptic('impactMedium');

        setLoadingId(null);
      }
    },
    [refetchcart],
  );

  const renderItem = useCallback(
    ({ item, index }) => {
      const isLast = index === localItems.length - 1;
      const isLoading = loadingId === item?._id;

      return (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: Colors?.white,
            paddingVertical: 15,
            paddingHorizontal: 10,

            borderTopLeftRadius: index === 0 ? 16 : 0,
            borderTopRightRadius: index === 0 ? 16 : 0,
            borderBottomLeftRadius: isLast ? 16 : 0,
            borderBottomRightRadius: isLast ? 16 : 0,

            borderTopWidth: 1,
            borderTopColor: Colors?.background,
          }}
        >
          {/* Item Name */}
          <AppText
            Title={`${formatText(item?.subType)} ${
              item?.attributes?.subType || ''
            }`}
            style={{
              fontSize: rf(14),
              fontFamily: Fonts?.Jakarta600,
              color: '#5A5E68',
            }}
          />

          {/* Quantity Controls */}
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity
              disabled={isLoading || item?.quantity === 0}
              style={{
                borderRadius: 100,
                borderWidth: 1,
                padding: 8,
                borderColor: '#8E9097',
                opacity: item?.quantity === 0 ? 0.5 : 1,
              }}
              onPress={() => handleQtyChange(item?._id, 'DECREMENT')}
            >
              <Image
                source={images?.minusicon}
                style={{ width: wp(3), height: wp(3) }}
                resizeMode="contain"
              />
            </TouchableOpacity>

            {isLoading ? (
              <ActivityIndicator
                size="small"
                color={Colors?.primary}
                style={{ marginHorizontal: 8 }}
              />
            ) : (
              <AppText
                Title={item?.quantity}
                style={{
                  marginHorizontal: 10,
                  fontSize: rf(15),
                  fontFamily: Fonts?.Jakarta600,
                  color: Colors?.primary,
                }}
              />
            )}

            <TouchableOpacity
              disabled={isLoading}
              style={{
                borderRadius: 100,
                borderWidth: 1,
                padding: 8,
                borderColor: '#8E9097',
                opacity: isLoading ? 0.5 : 1,
              }}
              onPress={() => handleQtyChange(item?._id, 'INCREMENT')}
            >
              <Image
                source={images?.plsuicon}
                style={{ width: wp(3), height: wp(3) }}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>
      );
    },
    [loadingId, localItems, handleQtyChange, formatText],
  );

  return (
    <View style={{ marginTop: 10 }}>
      <AppText
        Title={category}
        style={{
          color: Colors?.black,
          fontFamily: Fonts?.Jakarta400,
          fontSize: rf(14),
        }}
      />

      <FlatList
        style={{ marginTop: 5 }}
        data={localItems}
        keyExtractor={item => item?._id?.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews
      />
    </View>
  );
};

export default React.memo(CartSection);
