import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Colors from '../../constants/Colors';
import { hp, rf, wp } from '../../utils/Responvie';
import PrimaryButton from '../atoms/PrimaryButton';
import images from '../../assets/Images/images';
import AppText from '../atoms/AppText';
import { Fonts } from '../../constants/Fonts';

const CompleteModal = ({ onClose, visible, onSubmit, handleViewDetails }) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        {/* Outside click close */}
        <TouchableOpacity style={{}} onPress={onClose} />

        {/* Bottom Sheet */}
        <View style={styles.modalContainer}>
          <Image
            source={images?.Doneicons}
            style={{ width: wp(22), height: wp(22) }}
          />
          <AppText
            Title={'Successful!'}
            style={{
              color: Colors?.text,
              fontSize: rf(28),
              fontFamily: Fonts?.Jakarta700,
              marginVertical: 20,
            }}
          />
          <AppText
            Title={'Your AMC Request has been successfully submitted.'}
            style={{
              color: Colors?.black,
              fontSize: rf(13),
              fontFamily: Fonts?.Jakarta500,
              textAlign: 'center',
            }}
          />
          <AppText
            Title={'Our team will respond shortly.'}
            style={{
              color: Colors?.iconGray,
              marginTop: 10,
              fontSize: rf(13),
              fontFamily: Fonts?.Jakarta500,
              textAlign: 'center',
            }}
          />
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: 15,
              width: wp(80),
              paddingHorizontal: 10,
            }}
          >
            <TouchableOpacity
              onPress={handleViewDetails}
              style={{
                backgroundColor: Colors?.white,
                borderRadius: 45,
                paddingVertical: 12,
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                borderWidth: 1,
                borderColor: Colors?.primary,
                width: wp(35),
              }}
            >
              <AppText
                Title={'View Details'}
                style={{
                  color: Colors.primary,
                  fontSize: rf(15),
                  fontFamily: Fonts.Jakarta600,
                }}
              />
            </TouchableOpacity>
            <PrimaryButton
              title={'Done'}
              onPress={onSubmit}
              style={{ width: wp(35) }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default CompleteModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
  },

  modalContainer: {
    backgroundColor: Colors?.white,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    // maxHeight: hp(80),
    // alignSelf: 'center',
    alignItems: 'center',
    marginHorizontal: 22,

    // paddingBottom: 25,
  },
});
