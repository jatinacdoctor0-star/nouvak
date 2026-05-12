import React, { memo, useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import * as Animatable from 'react-native-animatable';

import AppText from '../atoms/AppText';
import { Fonts } from '../../constants/Fonts';
import Colors from '../../constants/Colors';
import { rf, wp } from '../../utils/Responvie';
import images from '../../assets/Images/images';
import useApi from '../../hooks/useApi';
import TopToast from '../common/TopToast';
import { AddToCart, updateCartQty } from '../../services/userService';
import useBookServices from '../../screens/BookingScreens/useBookServices';

const SelectBookservices = ({
  data = {},
  ID,
  refetch,
  onShowToast,
  naviagteddata,
}) => {
  const {
    activeIndex,
    qty,
    loadingId,
    handlePress,
    handleSubmit,
    handleIncrease,
    handleDecrease,
  } = useBookServices({ ID, refetch, onShowToast, naviagteddata });
  const { title = '', items = [] } = data;
  const handleAdd = (item, parentItem) => {
    handleSubmit(item, parentItem);
  };
  const renderChildItem = useCallback(
    ({ item, index, parentItem }) => {
      // console.log(item, 'chilrend cdta');
      if (!item) return null;
      const itemQty = qty[item?._id] || 0;

      return (
        <View style={styles.childItem}>
          <Animatable.Image
            animation="flipInX"
            duration={800}
            source={{ uri: item?.iconUrl }}
            style={styles.icon}
          />
          <AppText Title={item?.name} style={styles.childText} />

          {loadingId === item?._id ? (
            <ActivityIndicator
              color={Colors?.primary}
              size={'small'}
              style={{ marginTop: 8 }}
            />
          ) : (
            <>
              {/* {itemQty === 0 ? ( */}
              <TouchableOpacity
                style={styles.AddContenar}
                onPress={() => handleAdd(item, parentItem)}
              >
                <AppText
                  Title={'Add'}
                  style={{
                    color: Colors?.primary,
                    fontSize: rf(12),
                    fontFamily: Fonts?.Jakarta600,
                  }}
                />
              </TouchableOpacity>
              {/* ) : (
                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: 8,
                    alignItems: 'center',
                  }}
                >
                  <TouchableOpacity
                    style={{
                      padding: 4,
                      borderRadius: 100,
                      alignItems: 'center',
                      borderWidth: 1,
                      justifyContent: 'center',
                    }}
                    onPress={() => handleDecrease(item?._id)}
                  >
                    <Animatable.Image
                      source={images?.minusicon}
                      resizeMode="contain"
                      style={{ width: 13, height: 13 }}
                    />
                  </TouchableOpacity>

                  <AppText
                    key={itemQty}
                    duration={300}
                    animation="zoomIn"
                    Title={itemQty.toString()}
                    style={{
                      marginHorizontal: 10,
                      fontFamily: Fonts?.Jakarta500,
                      fontSize: rf(14),
                    }}
                  />

                  <TouchableOpacity
                    style={{
                      padding: 4,
                      borderRadius: 100,
                      alignItems: 'center',
                      borderWidth: 1,
                      justifyContent: 'center',
                    }}
                    onPress={() => handleIncrease(item?._id)}
                  >
                    <Animatable.Image
                      source={images?.plsuicon}
                      style={{ width: 13, height: 13 }}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                </View>
              )} */}
            </>
          )}
        </View>
      );
    },
    [qty, loadingId],
  );

  const renderItem = useCallback(
    ({ item, index }) => {
      // console.log(item, 'item pareny');

      if (!item) return null;
      const isOpen = activeIndex === index;

      return (
        <View style={styles.wrapper}>
          <TouchableOpacity
            activeOpacity={0.7}
            style={[styles.itemContainer, isOpen && styles.itemOpen]}
            onPress={() => handlePress(index)}
          >
            <View style={styles.leftContainer}>
              <Animatable.Image
                animation="flipInX"
                duration={500}
                source={{ uri: item?.iconUrl }}
                style={styles.icon}
              />

              <AppText
                Title={item?.name}
                style={styles.titleText}
                numberOfLines={1}
              />
            </View>

            <Animatable.Image
              duration={300}
              source={isOpen ? images?.Uparrow : images?.dwonarrow}
              style={styles.arrow}
            />
          </TouchableOpacity>

          {isOpen && (
            <Animatable.View
              animation="fadeInDown"
              duration={300}
              style={styles.card}
            >
              <FlatList
                data={item?.children || []}
                renderItem={({ item: child, index }) =>
                  renderChildItem({
                    item: child,
                    index,
                    parentItem: item,
                  })
                }
                keyExtractor={(child, i) =>
                  child?._id?.toString() || i.toString()
                }
                numColumns={3}
                showsVerticalScrollIndicator={false}
                columnWrapperStyle={styles.row}
              />
            </Animatable.View>
          )}
        </View>
      );
    },
    [activeIndex, handlePress, renderChildItem],
  );

  return (
    <View style={styles.container}>
      {!!title && <AppText Title={title} style={styles.headerText} />}

      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(item, index) =>
          item?._id?.toString() || index.toString()
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default memo(SelectBookservices);

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    paddingVertical: 8,
    marginTop: 5,
  },

  headerText: {
    color: Colors.text,
    fontSize: rf(15),
    marginTop: 5,
    fontFamily: Fonts.Jakarta700,
  },

  wrapper: {
    marginTop: 10,
  },

  itemContainer: {
    backgroundColor: Colors.white,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  itemOpen: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },

  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  icon: {
    width: wp(12),
    height: wp(12),
    resizeMode: 'contain',
  },

  titleText: {
    fontSize: rf(14),
    fontFamily: Fonts.Jakarta600,
    color: Colors.text,
    marginLeft: 10,
    flex: 1,
  },

  arrow: {
    width: wp(4),
    height: wp(4),
    resizeMode: 'contain',
  },

  card: {
    borderTopWidth: 1,
    borderTopColor: '#DDDDDD',
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    paddingBottom: 10,
  },

  row: {
    marginTop: 15,
    marginBottom: 10,
    justifyContent: 'space-around',
  },

  childItem: {
    alignItems: 'center',
    marginHorizontal: wp(5),
  },

  childText: {
    fontFamily: Fonts.Jakarta500,
    fontSize: rf(12),
    color: Colors.black,
    marginTop: 7,
    textAlign: 'center',
  },

  AddContenar: {
    borderWidth: 1,
    borderColor: Colors?.primary,
    paddingHorizontal: 15,
    paddingVertical: 3,
    borderRadius: 40,
    marginTop: 8,
  },
});
