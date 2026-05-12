// import {
//   Alert,
//   FlatList,
//   Image,
//   Modal,
//   Platform,
//   Pressable,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import React, { useCallback, useState } from 'react';
// import MainContainer from '../../components/common/MainContainer';
// import Header from '../../components/atoms/Header';
// import useHomeApi from '../../hooks/useHomeApi';
// import AutoSlider from '../../components/common/AutoSlider';
// import AppText from '../../components/atoms/AppText';
// import Colors from '../../constants/Colors';
// import { hp, rf, wp } from '../../utils/Responvie';
// import { Fonts } from '../../constants/Fonts';
// import TexinputWithLabel from '../../components/common/TexinputWithLabel';
// import ClickToOpenModal from '../../components/common/ClickToOpenModal';
// import GenralModal from '../../components/common/GenralModal';
// import { ServicesdData, TypeOfOption } from '../../utils/Hardcodedata';
// import { useLocation } from '../../context/LocationContext';
// import AddressModal from '../../components/templates/AddressModal';
// import useCartScreen from '../../hooks/useCartScreen';
// import images from '../../assets/Images/images';
// import * as Animatable from 'react-native-animatable';
// import PrimaryButton from '../../components/atoms/PrimaryButton';
// import { createEnquiry } from '../../services/userService';
// import CompleteModal from '../../components/Modals/CompleteModal';

// const AMCRequestquote = ({ route }) => {
//   const {
//     defaultAddress,
//     modalVisible,
//     selectedIndex,
//     defaultLoading,
//     setModalVisible,
//     handleDefaultAddress,
//     navigation,
//     handledelete,
//     AddressDeleetLoading,
//   } = useCartScreen();

//   const NaigatedData = route?.params;
//   const { location } = useLocation();
//   console.log(address, '-0-0-0-0');
//   const [PlaceTypeVibile, setPlaceTypeVibile] = useState(false);
//   const { data, loading, error, refetch } = useHomeApi('AMC');
//   const [name, setName] = useState('');

//   const [phone, setPhone] = useState('+44 8085546699');
//   const [PlaceType, setPlaceType] = useState('Select Any One');
//   const [isAddressChanged, setIsAddressChanged] = useState(false);
//   const address = defaultAddress?.data?.find(item => item?.isDefault === true);
//   const [SlecectCategoery, setSlecectCategoery] = useState(false);
//   console.log(address, 'lio');
//   const displayAddress = isAddressChanged
//     ? address?.landmark
//     : location?.address;
//   const [activeIndex, setActiveIndex] = useState(null);

//   const [cartItems, setCartItems] = useState({});
//   const handleAdd = (item, parentItem) => {
//     setCartItems(prev => {
//       const updated = {
//         ...prev,
//         [item._id]: 1,
//       };

//       console.log(item.name, 'Qty:', 1);
//       return updated;
//     });
//   };

//   const handleIncrease = id => {
//     setCartItems(prev => {
//       const newQty = (prev[id] || 0) + 1;

//       console.log('Qty:', newQty);

//       return {
//         ...prev,
//         [id]: newQty,
//       };
//     });
//   };

//   const handleDecrease = id => {
//     setCartItems(prev => {
//       const newQty = (prev[id] || 0) - 1;

//       if (newQty <= 0) {
//         const updated = { ...prev };
//         delete updated[id]; // remove item → show Add button
//         console.log('Removed item');
//         return updated;
//       }

//       console.log('Qty:', newQty);

//       return {
//         ...prev,
//         [id]: newQty,
//       };
//     });
//   };

//   const getCategoryDetails = () => {
//     const result = [];

//     ServicesdData.forEach(parent => {
//       const items = [];

//       parent.children?.forEach(child => {
//         const qty = cartItems[child._id];

//         if (qty) {
//           items.push({
//             type: child.name,
//             quantity: qty,
//           });
//         }
//       });

//       if (items.length > 0) {
//         result.push({
//           category: parent.name,
//           items: items,
//         });
//       }
//     });

//     return result;
//   };
//   const createPayload = () => {
//     return {
//       addressId: address?._id || '', // backend se aayega
//       // slot: 'FIRST_HALF', // dynamic bhi kar sakte ho
//       // date: '2026-05-10', // date picker se lo
//       subType: 'AMC',

//       amcDetails: {
//         place: PlaceType,
//         comment: 'Need AMC for residential property', // optional input bana lo
//         username: name,
//         phoneNumber: phone,
//         address: displayAddress,

//         categoryDetails: getCategoryDetails(),
//       },
//     };
//   };
//   const [Loading, setLoading] = useState(false);
//   const [CompleteModalVisbile, setCompleteModalVisbile] = useState(false);
//   const handleSubmit = async () => {
//     setLoading(true);
//     if (!name || name.trim() === '') {
//       Alert.alert('Validation Error', 'Name is required');
//       return;
//     }

//     // Phone validation
//     if (!phone || phone.trim() === '') {
//       Alert.alert('Validation Error', 'Phone number is required');
//       return;
//     }

//     // Simple phone format check (optional but recommended)
//     if (phone.replace(/\D/g, '').length < 10) {
//       Alert.alert('Validation Error', 'Enter valid phone number');
//       return;
//     }

//     // Place Type validation
//     if (!PlaceType || PlaceType === 'Select Any One') {
//       Alert.alert('Validation Error', 'Please select place type');
//       return;
//     }

//     // Address validation
//     if (!displayAddress || displayAddress.trim() === '') {
//       Alert.alert('Validation Error', 'Address is required');
//       return;
//     }
//     const payload = createPayload();

//     console.log('FINAL AMC PAYLOAD 👉', JSON.stringify(payload, null, 2));

//     try {
//       const res = await createEnquiry(payload);
//       if (res?.success === true) {
//         console.log(res?.data?.data, '-------');
//         setCompleteModalVisbile(true);
//       } else {
//       }
//     } catch (error) {
//       Alert.alert('Error', 'Something went wrong');
//     } finally {
//       setLoading(false);
//     }
//   };
//   const isFormValid =
//     name && phone && PlaceType !== 'Select Any One' && displayAddress;
//   const renderChildItem = useCallback(
//     ({ item, index, parentItem }) => {
//       // console.log(item, 'chilrend cdta');
//       if (!item) return null;
//       const itemQty = cartItems[item._id] || 0;
//       return (
//         <View style={styles.childItem}>
//           <Animatable.Image
//             animation="flipInX"
//             duration={800}
//             source={{ uri: item?.iconUrl }}
//             style={styles.icon}
//           />
//           <AppText Title={item?.name} style={styles.childText} />

//           <>
//             {itemQty === 0 ? (
//               <TouchableOpacity
//                 style={styles.AddContenar}
//                 onPress={() => handleAdd(item, parentItem)}
//               >
//                 <AppText
//                   Title={'Add'}
//                   style={{
//                     color: Colors?.primary,
//                     fontSize: rf(12),
//                     fontFamily: Fonts?.Jakarta600,
//                   }}
//                 />
//               </TouchableOpacity>
//             ) : (
//               <View
//                 style={{
//                   flexDirection: 'row',
//                   marginTop: 8,
//                   alignItems: 'center',
//                 }}
//               >
//                 <TouchableOpacity
//                   style={{
//                     padding: 4,
//                     borderRadius: 100,
//                     alignItems: 'center',
//                     borderWidth: 1,
//                     justifyContent: 'center',
//                   }}
//                   onPress={() => handleDecrease(item?._id)}
//                 >
//                   <Animatable.Image
//                     source={images?.minusicon}
//                     resizeMode="contain"
//                     style={{ width: 13, height: 13 }}
//                   />
//                 </TouchableOpacity>

//                 <AppText
//                   key={itemQty}
//                   duration={300}
//                   animation="zoomIn"
//                   Title={itemQty.toString()}
//                   style={{
//                     marginHorizontal: 10,
//                     fontFamily: Fonts?.Jakarta500,
//                     fontSize: rf(14),
//                   }}
//                 />

//                 <TouchableOpacity
//                   style={{
//                     padding: 4,
//                     borderRadius: 100,
//                     alignItems: 'center',
//                     borderWidth: 1,
//                     justifyContent: 'center',
//                   }}
//                   onPress={() => handleIncrease(item?._id)}
//                 >
//                   <Animatable.Image
//                     source={images?.plsuicon}
//                     style={{ width: 13, height: 13 }}
//                     resizeMode="contain"
//                   />
//                 </TouchableOpacity>
//               </View>
//             )}
//           </>
//         </View>
//       );
//     },
//     [cartItems],
//   );
//   const handlePress = index => {
//     if (activeIndex === index) {
//       setActiveIndex(null); // close if already open
//     } else {
//       setActiveIndex(index); // open clicked one
//     }
//   };
//   const renderItem = ({ item, index }) => {
//     if (!item) return null;
//     const isOpen = activeIndex === index;

//     return (
//       <View style={styles.wrapper}>
//         <TouchableOpacity
//           activeOpacity={0.7}
//           style={[styles.itemContainer]}
//           onPress={() => handlePress(index)}
//         >
//           <View style={styles.leftContainer}>
//             <Animatable.Image
//               animation="flipInX"
//               duration={500}
//               source={{ uri: item?.iconUrl }}
//               style={styles.icon}
//             />

//             <AppText
//               Title={item?.name}
//               style={styles.titleText}
//               numberOfLines={1}
//             />
//           </View>
//           <Animatable.Image
//             duration={300}
//             source={isOpen ? images?.Uparrow : images?.dwonarrow}
//             style={styles.arrow}
//           />
//         </TouchableOpacity>
//         {isOpen && (
//           <Animatable.View
//             animation="fadeInDown"
//             duration={300}
//             style={styles.card}
//           >
//             <FlatList
//               data={item?.children || []}
//               renderItem={({ item: child, index }) =>
//                 renderChildItem({
//                   item: child,
//                   index,
//                   parentItem: item,
//                 })
//               }
//               keyExtractor={(child, i) =>
//                 child?._id?.toString() || i.toString()
//               }
//               numColumns={3}
//               showsVerticalScrollIndicator={false}
//               columnWrapperStyle={styles.row}
//             />
//           </Animatable.View>
//         )}
//       </View>
//     );
//   };
//   const selectedCategories = getCategoryDetails();
//   return (
//     <MainContainer>
//       <Header title={NaigatedData?.name} />
//       {data?.map(item => {
//         if (item?.section === 'TOP') {
//           return <AutoSlider Data={item?.items} />;
//         }
//       })}
//       <AppText
//         Title={'Customer Details'}
//         style={{
//           color: Colors?.text,
//           fontSize: rf(16),
//           fontFamily: Fonts?.Jakarta500,
//           marginTop: 10,
//         }}
//       />
//       <TexinputWithLabel
//         Label={'Name*'}
//         PlaceHolder={'Enter Your Name'}
//         textInputValue={name}
//         onChangeText={e => setName(e)}
//       />
//       <TexinputWithLabel
//         Label={'Registed Phone No.*'}
//         PlaceHolder={'Enter Your Name'}
//         textInputValue={phone}
//         onChangeText={e => setPhone(e)}
//         editVisible={true}
//       />
//       <ClickToOpenModal
//         Label={'Place Type*'}
//         SelectData={PlaceType}
//         HandlePress={() => setPlaceTypeVibile(true)}
//       />
//       <GenralModal
//         visible={PlaceTypeVibile}
//         onClose={() => setPlaceTypeVibile(false)}
//         ModalTitle={'Select Place Type'}
//         data={TypeOfOption}
//         onSelect={e => setPlaceType(e)}
//       />
//       <View style={{ marginTop: 15 }}>
//         <AppText
//           Title={'Address* '}
//           style={{
//             color: Colors?.text,
//             fontSize: rf(12),
//             fontFamily: Fonts?.Jakarta600,
//           }}
//         />

//         <View style={styles?.AddressContainer}>
//           <AppText
//             Title={`${displayAddress} `}
//             style={{
//               color: Colors?.text,
//               fontSize: rf(12),
//               fontFamily: Fonts?.Jakarta600,
//               width: wp(55),
//             }}
//           />
//           <Pressable
//             onPress={() => setModalVisible(true)}
//             style={styles?.pressableDesign}
//           >
//             <AppText
//               Title={'Change'}
//               style={{
//                 fontSize: rf(10),
//                 color: Colors?.primary,
//                 fontFamily: Fonts?.Jakarta600,
//               }}
//             />
//           </Pressable>
//         </View>
//       </View>
//       <AddressModal
//         indexloading={defaultLoading}
//         visible={modalVisible}
//         onClose={() => setModalVisible(false)}
//         data={defaultAddress}
//         selectedIndex={selectedIndex}
//         onSelect={(id, index) => {
//           handleDefaultAddress(id, index);
//           setIsAddressChanged(true);
//           handleDefaultAddress(id, index);
//         }}
//         onAddNew={() => {
//           navigation.navigate('Addnewaddress');
//           setModalVisible(false);
//         }}
//         onDelete={(id, index) => handledelete(id, index)}
//         deletloading={AddressDeleetLoading}
//       />
//       <AppText
//         Title={'Related to AC & Heat Pump'}
//         style={{
//           fontFamily: Fonts?.Jakarta500,
//           fontSize: rf(16),
//           color: Colors?.text,
//           marginTop: 10,
//         }}
//       />
//       <AppText
//         Title={'Add AC & Heat Pump'}
//         style={{
//           color: Colors?.text,
//           fontSize: rf(12),
//           fontFamily: Fonts?.Jakarta600,
//           marginTop: 15,
//         }}
//       />
//       <Pressable
//         onPress={() => setSlecectCategoery(true)}
//         style={styles?.AddressContainer}
//       >
//         <AppText Title={'Selected AC '} style={{ color: Colors?.iconGray }} />
//         <Image source={images?.dwonarrow} style={{ width: 15, height: 15 }} />
//       </Pressable>

//       <View style={{ flex: 1 }}>
//         {selectedCategories.length === 0 ? (
//           <></>
//         ) : (
//           selectedCategories.map((cat, index) => (
//             <View key={index} style={{ marginBottom: 5 }}>
//               <AppText
//                 Title={cat.category}
//                 style={{
//                   fontFamily: Fonts.Jakarta600,
//                   fontSize: rf(12),
//                   color: Colors.black,
//                   marginTop: 15,
//                 }}
//               />

//               <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
//                 {cat.items.map((item, i) => (
//                   <View
//                     key={i}
//                     style={{
//                       backgroundColor: '#E8F4FF',
//                       paddingHorizontal: 8,
//                       paddingVertical: 4,
//                       borderRadius: 6,
//                       marginRight: 6,
//                       marginTop: 4,
//                     }}
//                   >
//                     <AppText
//                       Title={`${item.type} (${item.quantity})`}
//                       style={{
//                         fontSize: rf(10),
//                         fontFamily: Fonts.Jakarta500,
//                       }}
//                     />
//                   </View>
//                 ))}
//               </View>
//             </View>
//           ))
//         )}
//       </View>
//       <Modal
//         visible={SlecectCategoery}
//         transparent={true}
//         animationType="slide"
//         onRequestClose={() => setSlecectCategoery(false)}
//       >
//         <View style={styles.modalOverlay}>
//           {/* Outside click close */}
//           <TouchableOpacity
//             style={{ flex: 1 }}
//             onPress={() => setSlecectCategoery(false)}
//           />

//           {/* Bottom Sheet */}
//           <View style={styles.modalContainer}>
//             <View style={styles.headerRow}>
//               <AppText
//                 Title={'Select  Categories '}
//                 style={{
//                   fontFamily: Fonts?.Jakarta600,
//                   fontSize: rf(15),
//                   Color: Colors?.black,
//                 }}
//               />
//             </View>

//             <FlatList
//               scrollEnabled={true}
//               data={ServicesdData}
//               renderItem={renderItem}
//               keyExtractor={(item, index) =>
//                 item?._id?.toString() || index.toString()
//               }
//               showsVerticalScrollIndicator={false}
//             />
//             <PrimaryButton
//               title={'Done'}
//               onPress={() => setSlecectCategoery(false)}
//             />
//           </View>
//         </View>
//       </Modal>
//       <PrimaryButton
//         style={{ marginTop: 20 }}
//         title={'Submit'}
//         loading={Loading}
//         disabled={!isFormValid}
//         onPress={() => handleSubmit()}
//       />
//       <CompleteModal
//         visible={CompleteModalVisbile}
//         onSubmit={() => {
//           setCompleteModalVisbile(false);
//           setName('');
//           setPhone('');
//           setPlaceType('');
//           setIsAddressChanged('');
//           setSlecectCategoery(false);
//         }}
//         onClose={() => setCompleteModalVisbile(false)}
//       />
//     </MainContainer>
//   );
// };

// export default AMCRequestquote;

// const styles = StyleSheet.create({
//   AddressContainer: {
//     paddingVertical: 10,
//     justifyContent: 'space-between',
//     borderWidth: 1,
//     marginTop: 8,
//     // padding: 12,
//     borderColor: Colors?.iconGray,
//     minHeight: wp(11),
//     borderRadius: 10,
//     flexDirection: 'row',
//     paddingHorizontal: wp(4),
//     alignItems: 'center',
//     backgroundColor: Colors?.white,
//   },
//   pressableDesign: {
//     borderWidth: 1,
//     paddingHorizontal: 20,
//     paddingVertical: 4,
//     borderWidth: 1,
//     borderColor: Colors?.primary,
//     borderRadius: 4,
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.4)',
//     justifyContent: 'flex-end',
//   },

//   modalContainer: {
//     backgroundColor: Colors?.white,
//     paddingHorizontal: 20,
//     paddingBottom: 10,
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     maxHeight: hp(80),

//     paddingBottom: 25,
//   },

//   headerRow: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#E9F4FA',
//   },
//   label: {
//     color: Colors?.black,
//     fontSize: rf(13),
//     fontFamily: Fonts?.Jakarta600,
//   },
//   tagContainer: {
//     flexDirection: 'row',
//     flexWrap: 'wrap', // 👈 important
//     marginTop: 12,
//   },
//   headerText: {
//     color: Colors.text,
//     fontSize: rf(15),
//     marginTop: 5,
//     fontFamily: Fonts.Jakarta700,
//   },

//   wrapper: {
//     marginTop: 10,
//   },

//   itemContainer: {
//     backgroundColor: Colors.white,
//     paddingVertical: 12,
//     paddingHorizontal: 10,
//     borderRadius: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   itemOpen: {
//     borderBottomLeftRadius: 0,
//     borderBottomRightRadius: 0,
//   },

//   leftContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     flex: 1,
//   },

//   icon: {
//     width: wp(12),
//     height: wp(12),
//     resizeMode: 'contain',
//   },

//   titleText: {
//     fontSize: rf(14),
//     fontFamily: Fonts.Jakarta600,
//     color: Colors.text,
//     marginLeft: 10,
//     flex: 1,
//   },

//   arrow: {
//     width: wp(4),
//     height: wp(4),
//     resizeMode: 'contain',
//   },

//   card: {
//     borderTopWidth: 1,
//     borderTopColor: '#DDDDDD',
//     backgroundColor: Colors.white,
//     borderRadius: 16,
//     borderTopLeftRadius: 0,
//     borderTopRightRadius: 0,
//     paddingBottom: 10,
//   },

//   row: {
//     marginTop: 15,
//     marginBottom: 10,
//     justifyContent: 'space-around',
//   },

//   childItem: {
//     alignItems: 'center',
//     marginHorizontal: wp(5),
//   },

//   childText: {
//     fontFamily: Fonts.Jakarta500,
//     fontSize: rf(12),
//     color: Colors.black,
//     marginTop: 7,
//     textAlign: 'center',
//   },

//   AddContenar: {
//     borderWidth: 1,
//     borderColor: Colors?.primary,
//     paddingHorizontal: 15,
//     paddingVertical: 3,
//     borderRadius: 40,
//     marginTop: 8,
//   },
// });
import {
  Alert,
  FlatList,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useCallback, useState } from 'react';

import MainContainer from '../../components/common/MainContainer';
import Header from '../../components/atoms/Header';
import useHomeApi from '../../hooks/useHomeApi';
import AutoSlider from '../../components/common/AutoSlider';
import AppText from '../../components/atoms/AppText';
import Colors from '../../constants/Colors';
import { hp, rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import TexinputWithLabel from '../../components/common/TexinputWithLabel';
import ClickToOpenModal from '../../components/common/ClickToOpenModal';
import GenralModal from '../../components/common/GenralModal';
import { ServicesdData, TypeOfOption } from '../../utils/Hardcodedata';
import { useLocation } from '../../context/LocationContext';
import AddressModal from '../../components/templates/AddressModal';
import useCartScreen from '../../hooks/useCartScreen';
import images from '../../assets/Images/images';
import * as Animatable from 'react-native-animatable';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import CompleteModal from '../../components/Modals/CompleteModal';

import useCreateEnquiry from './useCreateEnquiry';

const AMCRequestquote = ({ route }) => {
  const {
    defaultAddress,
    modalVisible,
    selectedIndex,
    defaultLoading,
    setModalVisible,
    handleDefaultAddress,
    navigation,
    handledelete,
    AddressDeleetLoading,
  } = useCartScreen();

  const { location } = useLocation();
  const NaigatedData = route?.params;

  const { data } = useHomeApi('AMC');
  const { loading: apiLoading, submitEnquiry } = useCreateEnquiry();

  // ================= STATE =================
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+44 8085546699');
  const [PlaceType, setPlaceType] = useState('Select Any One');
  const [PlaceTypeVibile, setPlaceTypeVibile] = useState(false);
  const [isAddressChanged, setIsAddressChanged] = useState(false);
  const [SlecectCategoery, setSlecectCategoery] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const [cartItems, setCartItems] = useState({});
  const [CompleteModalVisbile, setCompleteModalVisbile] = useState(false);

  const address = defaultAddress?.data?.find(item => item?.isDefault === true);

  const displayAddress = isAddressChanged
    ? address?.landmark
    : location?.address;

  // ================= VALIDATION =================
  const validateForm = () => {
    if (!name?.trim()) {
      Alert.alert('Validation Error', 'Name is required');
      return false;
    }

    if (!phone?.trim()) {
      Alert.alert('Validation Error', 'Phone number is required');
      return false;
    }

    if (phone.replace(/\D/g, '').length < 10) {
      Alert.alert('Validation Error', 'Enter valid phone number');
      return false;
    }

    if (PlaceType === 'Select Any One') {
      Alert.alert('Validation Error', 'Please select place type');
      return false;
    }

    if (!displayAddress?.trim()) {
      Alert.alert('Validation Error', 'Address is required');
      return false;
    }

    return true;
  };

  // ================= CART =================
  const handleAdd = useCallback(item => {
    setCartItems(prev => ({ ...prev, [item._id]: 1 }));
  }, []);

  const handleIncrease = useCallback(id => {
    setCartItems(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  }, []);

  const handleDecrease = useCallback(id => {
    setCartItems(prev => {
      const newQty = (prev[id] || 0) - 1;

      if (newQty <= 0) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }

      return { ...prev, [id]: newQty };
    });
  }, []);

  // ================= CATEGORY =================
  const getCategoryDetails = () => {
    const result = [];

    ServicesdData.forEach(parent => {
      const items = [];

      parent.children?.forEach(child => {
        const qty = cartItems[child._id];
        if (qty) {
          items.push({
            type: child.name,
            quantity: qty,
          });
        }
      });

      if (items.length > 0) {
        result.push({
          category: parent.name,
          items,
        });
      }
    });

    return result;
  };
  const [enquiryData, setEnquiryData] = useState(null);
  console.log(enquiryData, 'enquiry data');
  const createPayload = () => ({
    addressId: address?._id || '',
    subType: 'AMC',
    amcDetails: {
      place: PlaceType,
      comment: 'Need AMC for residential property',
      username: name,
      phoneNumber: phone,
      address: displayAddress,
      categoryDetails: getCategoryDetails(),
    },
  });

  // ================= SUBMIT =================
  const handleSubmit = () => {
    if (!validateForm()) return;

    const payload = createPayload();

    submitEnquiry(payload, data => {
      setCompleteModalVisbile(true);
      setEnquiryData(data?.data);
      // reset
      setName('');
      setPhone('+44 8085546699');
      setPlaceType('Select Any One');
      setIsAddressChanged(false);
      setCartItems({});
    });
  };

  const isFormValid =
    name && phone && PlaceType !== 'Select Any One' && displayAddress;

  // ================= CHILD =================
  const renderChildItem = useCallback(
    ({ item }) => {
      const itemQty = cartItems[item._id] || 0;

      return (
        <View style={styles.childItem}>
          <Animatable.Image
            source={{ uri: item?.iconUrl }}
            style={styles.icon}
          />
          <AppText Title={item?.name} style={styles.childText} />

          {itemQty === 0 ? (
            <TouchableOpacity
              style={styles.AddContenar}
              onPress={() => handleAdd(item)}
            >
              <AppText Title={'Add'} style={{ color: Colors.primary }} />
            </TouchableOpacity>
          ) : (
            <View style={{ flexDirection: 'row', marginTop: 8 }}>
              <TouchableOpacity
                style={{
                  padding: 4,
                  borderRadius: 100,
                  alignItems: 'center',
                  borderWidth: 1,
                  justifyContent: 'center',
                }}
                onPress={() => handleDecrease(item._id)}
              >
                <Image
                  source={images.minusicon}
                  style={{ width: 13, height: 13 }}
                  resizeMode="contain"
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
                  width: wp(2),

                  textAlign: 'center',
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
                onPress={() => handleIncrease(item._id)}
              >
                <Image
                  source={images.plsuicon}
                  style={{ width: 13, height: 13 }}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
          )}
        </View>
      );
    },
    [cartItems],
  );

  const renderItem = ({ item, index }) => {
    const isOpen = activeIndex === index;

    return (
      <View style={styles.wrapper}>
        <TouchableOpacity onPress={() => setActiveIndex(isOpen ? null : index)}>
          <View style={styles.itemContainer}>
            <View style={styles.leftContainer}>
              <Animatable.Image
                source={{ uri: item?.iconUrl }}
                style={styles.icon}
              />
              <AppText Title={item?.name} style={styles.titleText} />
            </View>

            <Image
              source={isOpen ? images.Uparrow : images.dwonarrow}
              style={styles.arrow}
            />
          </View>
        </TouchableOpacity>

        {isOpen && (
          <View style={styles.card}>
            <FlatList
              data={item.children || []}
              renderItem={renderChildItem}
              keyExtractor={(child, i) => child?._id || i.toString()}
              numColumns={3}
              columnWrapperStyle={styles.row}
            />
          </View>
        )}
      </View>
    );
  };

  const selectedCategories = getCategoryDetails();

  // ================= UI =================
  return (
    <MainContainer>
      <Header title={NaigatedData?.name} />

      {data?.map(item =>
        item?.section === 'TOP' ? <AutoSlider Data={item?.items} /> : null,
      )}

      <AppText
        Title={'Customer Details'}
        style={{
          color: Colors?.text,
          fontSize: rf(16),
          fontFamily: Fonts?.Jakarta500,
          marginTop: 10,
        }}
      />
      <TexinputWithLabel
        Label={'Name*'}
        PlaceHolder={'Enter Your Name'}
        textInputValue={name}
        onChangeText={e => setName(e)}
      />
      <TexinputWithLabel
        Label={'Registed Phone No.*'}
        PlaceHolder={'Enter Your Name'}
        textInputValue={phone}
        onChangeText={e => setPhone(e)}
        editVisible={true}
      />
      <ClickToOpenModal
        Label={'Place Type*'}
        SelectData={PlaceType}
        HandlePress={() => setPlaceTypeVibile(true)}
      />
      <GenralModal
        visible={PlaceTypeVibile}
        onClose={() => setPlaceTypeVibile(false)}
        ModalTitle={'Select Place Type'}
        data={TypeOfOption}
        onSelect={e => setPlaceType(e)}
      />
      <View style={{ marginTop: 15 }}>
        <AppText
          Title={'Address* '}
          style={{
            color: Colors?.text,
            fontSize: rf(12),
            fontFamily: Fonts?.Jakarta600,
          }}
        />

        <View style={styles?.AddressContainer}>
          <AppText
            Title={`${displayAddress} `}
            style={{
              color: Colors?.text,
              fontSize: rf(12),
              fontFamily: Fonts?.Jakarta600,
              width: wp(55),
            }}
          />
          <Pressable
            onPress={() => setModalVisible(true)}
            style={styles?.pressableDesign}
          >
            <AppText
              Title={'Change'}
              style={{
                fontSize: rf(10),
                color: Colors?.primary,
                fontFamily: Fonts?.Jakarta600,
              }}
            />
          </Pressable>
        </View>
      </View>
      <AddressModal
        indexloading={defaultLoading}
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        data={defaultAddress}
        selectedIndex={selectedIndex}
        onSelect={(id, index) => {
          handleDefaultAddress(id, index);
          setIsAddressChanged(true);
          handleDefaultAddress(id, index);
        }}
        onAddNew={() => {
          navigation.navigate('Addnewaddress');
          setModalVisible(false);
        }}
        onDelete={(id, index) => handledelete(id, index)}
        deletloading={AddressDeleetLoading}
      />
      <AppText
        Title={'Related to AC & Heat Pump'}
        style={{
          fontFamily: Fonts?.Jakarta500,
          fontSize: rf(16),
          color: Colors?.text,
          marginTop: 10,
        }}
      />
      <AppText
        Title={'Add AC & Heat Pump'}
        style={{
          color: Colors?.text,
          fontSize: rf(12),
          fontFamily: Fonts?.Jakarta600,
          marginTop: 15,
        }}
      />
      <Pressable
        onPress={() => setSlecectCategoery(true)}
        style={styles?.AddressContainer}
      >
        <AppText Title={'Selected AC '} style={{ color: Colors?.iconGray }} />
        <Image source={images?.dwonarrow} style={{ width: 15, height: 15 }} />
      </Pressable>

      <View style={{ flex: 1 }}>
        {selectedCategories.length === 0 ? (
          <></>
        ) : (
          selectedCategories.map((cat, index) => (
            <View key={index} style={{ marginBottom: 5 }}>
              <AppText
                Title={cat.category}
                style={{
                  fontFamily: Fonts.Jakarta600,
                  fontSize: rf(12),
                  color: Colors.black,
                  marginTop: 15,
                }}
              />

              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                {cat.items.map((item, i) => (
                  <View
                    key={i}
                    style={{
                      backgroundColor: '#E8F4FF',
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: 6,
                      marginRight: 6,
                      marginTop: 4,
                    }}
                  >
                    <AppText
                      Title={`${item.type} (${item.quantity})`}
                      style={{
                        fontSize: rf(10),
                        fontFamily: Fonts.Jakarta500,
                      }}
                    />
                  </View>
                ))}
              </View>
            </View>
          ))
        )}
      </View>
      <Modal
        visible={SlecectCategoery}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setSlecectCategoery(false)}
      >
        <View style={styles.modalOverlay}>
          {/* Outside click close */}
          <TouchableOpacity
            style={{ flex: 1 }}
            onPress={() => setSlecectCategoery(false)}
          />

          {/* Bottom Sheet */}
          <View style={styles.modalContainer}>
            <View style={styles.headerRow}>
              <AppText
                Title={'Select  Categories '}
                style={{
                  fontFamily: Fonts?.Jakarta600,
                  fontSize: rf(15),
                  Color: Colors?.black,
                }}
              />
            </View>

            <FlatList
              scrollEnabled={true}
              data={ServicesdData}
              renderItem={renderItem}
              keyExtractor={(item, index) =>
                item?._id?.toString() || index.toString()
              }
              showsVerticalScrollIndicator={false}
            />
            <PrimaryButton
              title={'Done'}
              onPress={() => setSlecectCategoery(false)}
            />
          </View>
        </View>
      </Modal>

      <PrimaryButton
        style={{ marginTop: 20, marginBottom: 30 }}
        title={'Submit'}
        loading={apiLoading}
        disabled={!isFormValid || apiLoading}
        onPress={handleSubmit}
      />

      <CompleteModal
        visible={CompleteModalVisbile}
        onSubmit={() => navigation?.goBack('')}
        handleViewDetails={() => {
          navigation?.navigate('ViewamcRequest', enquiryData);
          setCompleteModalVisbile(false);
        }}
        onClose={() => setCompleteModalVisbile(false)}
      />
    </MainContainer>
  );
};

export default AMCRequestquote;
const styles = StyleSheet.create({
  AddressContainer: {
    paddingVertical: 10,
    justifyContent: 'space-between',
    borderWidth: 1,
    marginTop: 8,
    // padding: 12,
    borderColor: Colors?.iconGray,
    minHeight: wp(11),
    borderRadius: 10,
    flexDirection: 'row',
    paddingHorizontal: wp(4),
    alignItems: 'center',
    backgroundColor: Colors?.white,
  },
  pressableDesign: {
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: Colors?.primary,
    borderRadius: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },

  modalContainer: {
    backgroundColor: Colors?.white,
    paddingHorizontal: 20,
    paddingBottom: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: hp(80),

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
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap', // 👈 important
    marginTop: 12,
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
