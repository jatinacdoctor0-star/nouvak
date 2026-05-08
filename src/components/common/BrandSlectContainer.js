import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Colors from '../../constants/Colors';
import { hp, rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import AppText from '../atoms/AppText';
import images from '../../assets/Images/images';
import { Image } from 'react-native-animatable';
import MainContainer from './MainContainer';
import Header from '../atoms/Header';
import TexinputWithLabel from './TexinputWithLabel';
import { getBrandList } from '../../services/userService';

const BrandSlectContainer = ({
  SelectData,
  HandlePress,
  downarrowVisible,
  inputBoxStyle,
  onSelect,
}) => {
  const [visible, setVisible] = useState(false);

  const [data, setData] = useState([]);

  const [loadng, setloadng] = useState(true);
  const [search, setSearch] = useState('');
  const [filteredData, setFilteredData] = useState(data);

  useEffect(() => {
    setloadng(true);
    getBrand();
  }, []);

  useEffect(() => {
    setFilteredData(data);
  }, [data]);

  const getBrand = async () => {
    try {
      const res = await getBrandList();

      if (res?.success === true) {
        setData(res?.data?.data);
      } else {
        Alert.alert(res?.message);
      }
    } catch (error) {
      Alert.alert(error?.message);
    } finally {
      setloadng(false);
    }
  };
  const handleSearch = text => {
    setSearch(text);
    const filtered = data.filter(item =>
      item?.name?.toLowerCase().includes(text.toLowerCase()),
    );
    setFilteredData(filtered);
  };
  return (
    <View style={{ marginTop: 15 }}>
      <AppText
        Title={'Brand'}
        style={{
          color: Colors?.text,
          fontSize: rf(12),
          fontFamily: Fonts?.Jakarta600,
        }}
      />
      <TouchableOpacity
        onPress={() => setVisible(true)}
        style={[styles?.inpputBox, inputBoxStyle]}
      >
        <AppText Title={SelectData} style={styles?.input} />
        {downarrowVisible === true ? (
          <Image source={images?.dwonarrow} style={{ width: 18, height: 18 }} />
        ) : null}
      </TouchableOpacity>

      <Modal
        visible={visible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.modalOverlay}>
          {/* Outside click close */}
          {/* Bottom Sheet */}
          <Pressable onPress={() => setVisible(false)} />
          <View style={styles.modalContainer}>
            <Header title={'Select brand'} onPress={() => setVisible(false)} />
            <TexinputWithLabel
              Label={''}
              marginTop={0}
              editVisible={true}
              PlaceHolder={'Search Brand'}
              textInputValue={search}
              onChangeText={handleSearch}
            />
            <AppText
              Title={'Select Brand'}
              style={{
                color: Colors?.text,
                fontSize: rf(12),
                marginTop: 15,
                fontFamily: Fonts?.Jakarta600,
              }}
            />
            {loadng ? (
              <View
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ActivityIndicator size={'large'} color={Colors?.primary} />
              </View>
            ) : (
              <FlatList
                data={filteredData}
                numColumns={3}
                keyExtractor={item => item._id}
                columnWrapperStyle={styles.row}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => {
                  return (
                    <TouchableOpacity
                      style={styles.card}
                      onPress={() => {
                        onSelect(item);
                        setVisible(false);
                        setSearch('');
                      }}
                    >
                      <Image
                        source={{ uri: item?.brandLogoUrl }}
                        style={styles.logo}
                        resizeMode="contain"
                      />
                      <Text style={styles.name}>{item.name}</Text>
                    </TouchableOpacity>
                  );
                }}
              />
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default BrandSlectContainer;

const styles = StyleSheet.create({
  inpputBox: {
    borderWidth: 1,
    marginTop: 8,
    // padding: 12,
    borderColor: Colors?.iconGray,
    height: wp(11),
    borderRadius: 10,
    flexDirection: 'row',
    paddingHorizontal: wp(4),
    alignItems: 'center',
    backgroundColor: Colors?.white,
  },
  input: {
    flex: 1,
    fontSize: rf(12),
    fontFamily: Fonts?.Jakarta500,
    color: Colors?.black,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    // justifyContent: 'flex-end',
  },

  modalContainer: {
    marginTop: Platform.OS === 'ios' ? 60 : 10,
    flex: 1,
    backgroundColor: Colors?.white,
    paddingHorizontal: 20,
    paddingBottom: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    // maxHeight: hp(50),
    paddingBottom: 25,
  },

  headerRow: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E9F4FA',
  },
  label: {
    color: Colors?.black,
    fontSize: rf(13),
    fontFamily: Fonts?.Jakarta600,
  },
  row: {
    justifyContent: 'space-between',
    marginTop: 15,
  },
  card: {
    backgroundColor: Colors?.background,
    flex: 1,
    marginHorizontal: 5,
    // marginBottom: 10,
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
    elevation: 3,
  },
  logo: {
    width: 55,
    height: 55,
    marginBottom: 8,
  },

  name: {
    fontSize: rf(12),
    fontFamily: Fonts?.Jakarta500,
    color: '#000',
    textAlign: 'center',
  },
});
