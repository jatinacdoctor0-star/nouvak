// import { Image, StyleSheet, Text, View } from 'react-native';
// import React from 'react';
// import MainContainer from '../../components/common/MainContainer';
// import Header from '../../components/atoms/Header';
// import Colors from '../../constants/Colors';
// import AppText from '../../components/atoms/AppText';
// import { rf } from '../../utils/Responvie';
// import { Fonts } from '../../constants/Fonts';

// const ViewamcRequest = ({ route }) => {
//   const data = route?.params;
//   console.log(data, 'ads');
//   return (
//     <MainContainer>
//       <Header title={'View Request'} />
//       <View
//         style={{
//           borderRadius: 16,
//           borderWidth: 1,
//           borderColor: Colors?.primary,
//           paddingBottom: 10,
//         }}
//       >
//         <View
//           style={{
//             backgroundColor: '#EAD0F7',
//             paddingVertical: 8,
//             paddingHorizontal: 16,
//             borderTopLeftRadius: 16,
//             borderTopRightRadius: 16,
//             borderWidth: 0,
//           }}
//         >
//           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//             <Image
//               source={{
//                 uri: 'https://res.cloudinary.com/dfdszaroc/image/upload/v1774695756/Frame_7-1_t3kx6q.png',
//               }}
//               style={{ width: 20, height: 20, marginRight: 5 }}
//             />
//             <AppText
//               Title={data?.enquiry?.subType}
//               style={{
//                 color: Colors?.text,
//                 fontSize: rf(12),
//                 fontFamily: Fonts?.Jakarta400,
//               }}
//             />
//           </View>
//           <AppText
//             Title={'Request ID'}
//             style={{
//               color: Colors?.labelColor,
//               fontSize: rf(12),
//               fontFamily: Fonts?.Jakarta400,
//               marginTop: 5,
//             }}
//           />
//         </View>

//         <View
//           style={{
//             flexDirection: 'row',
//             alignItems: 'center',
//             justifyContent: 'space-between',
//             borderBottomWidth: 1,
//             borderBottomColor: Colors?.borderColor,
//           }}
//         >
//           <View
//             style={{
//               backgroundColor: Colors?.background,
//               flex: 2,
//               paddingHorizontal: 15,
//               paddingVertical: 15,
//             }}
//           >
//             <AppText
//               Title={'Name'}
//               style={{
//                 color: Colors?.labelColor,
//                 fontFamily: Fonts?.Jakarta400,
//                 fontSize: rf(12),
//               }}
//             />
//             <AppText
//               Title={data?.amcDetails?.username}
//               style={{
//                 color: Colors?.text,
//                 fontFamily: Fonts?.Jakarta600,
//                 fontSize: rf(14),
//                 marginTop: 7,
//               }}
//             />
//           </View>
//           <View
//             style={{
//               backgroundColor: Colors?.background,
//               flex: 2,
//               paddingHorizontal: 15,
//               paddingVertical: 15,
//             }}
//           >
//             <AppText
//               Title={'Place Type'}
//               style={{
//                 color: Colors?.labelColor,
//                 fontFamily: Fonts?.Jakarta400,
//                 fontSize: rf(12),
//               }}
//             />
//             <AppText
//               Title={data?.amcDetails?.place}
//               style={{
//                 color: Colors?.text,
//                 fontFamily: Fonts?.Jakarta600,
//                 fontSize: rf(14),
//                 marginTop: 7,
//               }}
//             />
//           </View>
//         </View>

//         <View
//           style={{
//             backgroundColor: Colors?.background,
//             borderBottomWidth: 1,
//             borderBottomColor: Colors?.borderColor,
//             paddingHorizontal: 15,
//             paddingVertical: 15,
//           }}
//         >
//           <AppText
//             Title={'Address'}
//             style={{
//               color: Colors?.labelColor,
//               fontFamily: Fonts?.Jakarta400,
//               fontSize: rf(12),
//             }}
//           />
//           <AppText
//             Title={data?.amcDetails?.address}
//             style={{
//               color: Colors?.text,
//               fontFamily: Fonts?.Jakarta600,
//               fontSize: rf(14),
//               marginTop: 7,
//             }}
//           />
//         </View>
//       </View>
//     </MainContainer>
//   );
// };

// export default ViewamcRequest;

// const styles = StyleSheet.create({});
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import MainContainer from '../../components/common/MainContainer';
import Header from '../../components/atoms/Header';
import AppText from '../../components/atoms/AppText';
import * as Animatable from 'react-native-animatable';

import Colors from '../../constants/Colors';
import { rf } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import images from '../../assets/Images/images';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import { useNavigation } from '@react-navigation/native';

const ViewamcRequest = ({ route }) => {
  const data = route?.params || {};
  const naviagtion = useNavigation();
  // Memoized values (prevents unnecessary recalculation)
  const enquiry = useMemo(() => data?.enquiry || {}, [data]);
  const amcDetails = useMemo(() => data?.amcDetails || {}, [data]);
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <MainContainer>
      <Header title="View Request" />

      <View style={styles.container}>
        {/* Header Section */}
        <View style={styles.topHeader}>
          <View style={styles.row}>
            <Image
              source={{
                uri: 'https://res.cloudinary.com/dfdszaroc/image/upload/v1774695756/Frame_7-1_t3kx6q.png',
              }}
              style={styles.icon}
            />
            <AppText
              Title={enquiry?.subType || 'N/A'}
              style={styles.subTypeText}
            />
          </View>

          <AppText Title="Request ID" style={styles.requestId} />
        </View>

        {/* Name + Place */}
        <View style={[styles.row, styles.borderBottom]}>
          <InfoBlock label="Name" value={amcDetails?.username} />
          <InfoBlock label="Place Type" value={amcDetails?.place} />
        </View>

        {/* Address */}
        <View style={[styles.fullWidthBlock, styles.borderBottom]}>
          <AppText Title="Address" style={styles.label} />
          <AppText Title={amcDetails?.address || 'N/A'} style={styles.value} />
        </View>
      </View>

      <AppText
        Title={'Selected AC & Heat Pump'}
        style={{
          color: Colors?.text,
          fontSize: rf(14),
          fontFamily: Fonts?.Jakarta700,
          marginVertical: 12,
        }}
      />
      <FlatList
        data={data?.amcDetails?.categoryDetails}
        renderItem={({ item, index }) => {
          const isOpen = openIndex === index;
          return (
            <View>
              <Pressable
                onPress={() => {
                  setOpenIndex(openIndex === index ? null : index);
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingHorizontal: 15,
                  backgroundColor: Colors?.white,
                  paddingVertical: 12,
                  borderLeftWidth: 4,
                  borderLeftColor: Colors?.primary,
                  marginTop: 7,
                }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}
                >
                  <AppText
                    Title={index + 1}
                    style={{
                      fontFamily: Fonts?.Jakarta600,
                      fontSize: rf(13),
                      color: Colors?.labelColor,
                    }}
                  />
                  <AppText
                    Title={item?.category}
                    style={{
                      fontFamily: Fonts?.Jakarta600,
                      fontSize: rf(13),
                      color: Colors?.labelColor,
                      marginLeft: 7,
                    }}
                  />
                </View>

                <Image
                  source={isOpen ? images?.Uparrow : images?.dwonarrow}
                  style={{ width: 15, height: 15 }}
                />
              </Pressable>
              {isOpen && (
                <Animatable.View
                  animation="fadeInDown"
                  duration={300}
                  style={{
                    backgroundColor: Colors?.white,
                    paddingVertical: 12,
                    paddingHorizontal: 16,
                    borderWidth: 1,
                    borderColor: Colors?.primary,
                    borderBottomLeftRadius: 16,
                    borderBottomRightRadius: 16,
                  }}
                >
                  <FlatList
                    data={item?.items}
                    renderItem={({ item, index }) => {
                      return (
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            borderBottomWidth: 1,
                            borderBottomColor: Colors?.labelColor,
                            paddingVertical: 10,
                            marginTop: 5,
                          }}
                        >
                          <AppText
                            Title={item?.type}
                            style={{
                              color: Colors?.text,
                              fontSize: rf(13),
                              fontFamily: Fonts?.Jakarta400,
                            }}
                          />
                          <AppText
                            Title={`QTY ${item?.quantity}`}
                            style={{
                              color: Colors?.text,
                              fontSize: rf(13),
                              fontFamily: Fonts?.Jakarta600,
                            }}
                          />
                        </View>
                      );
                    }}
                  />
                </Animatable.View>
              )}
            </View>
          );
        }}
      />
      <PrimaryButton
        title={'Go To Home'}
        onPress={() => {
          naviagtion.reset({
            index: 0,
            routes: [{ name: 'BottomNavigation' }],
          });
        }}
      />
    </MainContainer>
  );
};

export default ViewamcRequest;

// 🔹 Reusable Component (clean + scalable)
const InfoBlock = ({ label, value }) => (
  <View style={styles.infoBlock}>
    <AppText Title={label} style={styles.label} />
    <AppText Title={value || 'N/A'} style={styles.value} />
  </View>
);

// 🔹 Styles
const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.primary,
    paddingBottom: 10,
  },

  topHeader: {
    backgroundColor: '#EAD0F7',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderColor,
  },

  icon: {
    width: 20,
    height: 20,
    marginRight: 5,
  },

  subTypeText: {
    color: Colors.text,
    fontSize: rf(12),
    fontFamily: Fonts.Jakarta400,
  },

  requestId: {
    color: Colors.labelColor,
    fontSize: rf(12),
    fontFamily: Fonts.Jakarta400,
    marginTop: 5,
  },

  infoBlock: {
    flex: 2,
    backgroundColor: Colors.background,
    paddingHorizontal: 15,
    paddingVertical: 15,
  },

  fullWidthBlock: {
    backgroundColor: Colors.background,
    paddingHorizontal: 15,
    paddingVertical: 15,
  },

  label: {
    color: Colors.labelColor,
    fontFamily: Fonts.Jakarta400,
    fontSize: rf(12),
  },

  value: {
    color: Colors.text,
    fontFamily: Fonts.Jakarta600,
    fontSize: rf(14),
    marginTop: 7,
  },
});
