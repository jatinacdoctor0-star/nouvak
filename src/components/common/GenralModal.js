import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import Colors from '../../constants/Colors';
import AppText from '../atoms/AppText';
import { hp, rf } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';

const GenralModal = ({ ModalTitle, visible, onClose, data, onSelect }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const handleSelect = (item, index) => {
    setSelectedIndex(index);

    // 👇 parent ko value bhejo
    onSelect && onSelect(item?.label);

    // 👇 modal close
    onClose && onClose();
  };
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        {/* Outside click close */}
        <TouchableOpacity style={{ flex: 1 }} onPress={onClose} />

        {/* Bottom Sheet */}
        <View style={styles.modalContainer}>
          <View style={styles.headerRow}>
            <AppText
              Title={ModalTitle}
              style={{
                fontFamily: Fonts?.Jakarta600,
                fontSize: rf(15),
                Color: Colors?.black,
              }}
            />
          </View>
          <View style={styles.tagContainer}>
            {data?.map((item, index) => {
              const isSelected = selectedIndex === index;
              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.tag,
                    {
                      borderColor: isSelected
                        ? Colors.primary
                        : Colors.iconGray,
                    },
                  ]}
                  onPress={() => handleSelect(item, index)}
                >
                  <AppText
                    Title={item?.label}
                    style={[
                      styles.label,
                      { color: isSelected ? Colors?.primary : Colors?.text },
                    ]}
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default GenralModal;

const styles = StyleSheet.create({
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
    maxHeight: hp(50),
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

  tag: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: Colors?.white,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: Colors?.iconGray,

    marginRight: 15,
    marginBottom: 8,
  },
});
