import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import MainContainer from '../../components/common/MainContainer';
import Header from '../../components/atoms/Header';
import AppText from '../../components/atoms/AppText';
import Colors from '../../constants/Colors';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import { getMyAddress } from '../../services/userService';
import images from '../../assets/Images/images';
import useCartScreen from '../../hooks/useCartScreen';

const ManageAddress = () => {
  const {
    cartData,
    loadingCart,
    defaultAddress,
    AddressLoading,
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
  const [error, setError] = useState('');
  // const [defaultAddress, setDefaultAddress] = useState([]);
  // const [loading, setloading] = useState(true);
  const [indexloading, setIndexLoading] = useState(null);
  console.log(defaultAddress, '------');

  return (
    <MainContainer>
      <Header title={'Manage Address'} />

      {AddressLoading ? (
        <View
          style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
        >
          <ActivityIndicator color={Colors?.primary} size={'large'} />
        </View>
      ) : error ? (
        <View
          style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}
        >
          <AppText
            Title={error}
            style={{
              color: Colors?.black,
              fontSize: rf(17),
              fontFamily: Fonts?.Jakarta500,
            }}
          />
        </View>
      ) : (
        <>
          <AppText
            Title={'Saved Address'}
            style={{
              color: Colors?.black,
              fontSize: rf(14),
              fontFamily: Fonts?.Jakarta600,
              marginTop: 20,
            }}
          />

          <FlatList
            data={defaultAddress?.data}
            keyExtractor={item => item?._id?.toString()}
            renderItem={({ item, index }) => {
              console.log(item?.ownerName);
              return (
                <TouchableOpacity
                  onPress={() => handleDefaultAddress(item?._id, index)}
                  style={[
                    styles.card,
                    {
                      borderWidth: item?.isDefault ? 1 : 0,
                      borderColor: item?.isDefault
                        ? Colors?.primary
                        : 'transparent',
                    },
                  ]}
                >
                  {item?.isDefault && (
                    <Image
                      source={images?.deafult}
                      style={{
                        width: wp(15),
                        height: wp(15),
                        position: 'absolute',
                        right: 0,
                      }}
                    />
                  )}

                  <View style={styles.row}>
                    {defaultLoading === index ? (
                      <ActivityIndicator
                        color={Colors?.primary}
                        size={'small'}
                      />
                    ) : (
                      <Image
                        source={
                          item?.isDefault
                            ? images?.radiocheck
                            : images?.radiouncheck
                        }
                        style={{ width: 20, height: 20 }}
                        resizeMode="contain"
                      />
                    )}

                    <AppText Title={item?.ownerName} style={styles.name} />

                    <View style={styles.tag}>
                      <AppText Title={item?.saveAs} style={styles.tagText} />
                    </View>
                  </View>

                  <AppText Title={item?.street} style={styles.street} />
                  <AppText Title={item?.landmark} style={styles.landmark} />

                  <View style={styles.bottomRow}>
                    <AppText
                      Title={`+44 ${defaultAddress?.phoneNumber || ''}`}
                      style={styles.phone}
                    />

                    <View style={styles.iconRow}>
                      <TouchableOpacity
                        style={{ marginRight: 15 }}
                        // onPress={() => onEdit(item)}
                      >
                        <Image
                          source={images?.editicon}
                          style={{ width: 18, height: 18 }}
                        />
                      </TouchableOpacity>

                      {AddressDeleetLoading === index ? (
                        <ActivityIndicator
                          color={Colors?.primary}
                          size={'small'}
                        />
                      ) : (
                        <TouchableOpacity
                          // onPress={() => onDelete(item?._id, index)}
                          onPress={() => handledelete(item?._id, index)}
                        >
                          <Image
                            source={images?.deleteicon}
                            style={{ width: 18, height: 18 }}
                          />
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
          <TouchableOpacity
            onPress={() => {
              navigation?.navigate('Addnewaddress');
            }}
            style={{
              backgroundColor: Colors?.white,
              paddingVertical: 10,
              alignItems: 'center',
              flexDirection: 'row',
              borderRadius: 100,
              marginHorizontal: 10,
              marginTop: 10,
              justifyContent: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 3 },
              shadowOpacity: 0.2,
              shadowRadius: 4,
              elevation: 5,
              marginBottom: 25,
            }}
          >
            <Image
              source={images?.Plusiconforaddaddress}
              style={{ width: 18, height: 18 }}
            />
            <AppText
              Title={'Add New Address'}
              style={{
                color: Colors?.text,
                fontSize: rf(15),
                fontFamily: Fonts?.Jakarta600,
                marginLeft: 8,
              }}
            />
          </TouchableOpacity>
        </>
      )}
    </MainContainer>
  );
};

export default ManageAddress;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  card: {
    backgroundColor: Colors?.white,
    padding: 12,
    borderRadius: 18,
    marginVertical: 8,
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  name: {
    color: Colors?.black,
    fontFamily: Fonts?.Jakarta600,
    fontSize: rf(14),
    marginLeft: 5,
  },

  tag: {
    backgroundColor: '#E9F4FA',
    padding: 3,
    borderRadius: 5,
    marginLeft: 5,
  },

  tagText: {
    fontFamily: Fonts?.Jakarta400,
    fontSize: rf(10),
    color: '#090E1D',
  },

  street: {
    marginLeft: 25,
    marginTop: 15,
    color: Colors?.black,
    fontSize: rf(14),
    fontFamily: Fonts?.Jakarta600,
  },

  landmark: {
    marginLeft: 25,
    marginTop: 3,
    color: Colors?.labelColor,
    fontSize: rf(12),
    width: wp(60),
    fontFamily: Fonts?.Jakarta500,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 15,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
  },
});
