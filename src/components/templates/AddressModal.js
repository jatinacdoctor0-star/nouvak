import {
  View,
  Modal,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import AppText from '../atoms/AppText';
import Colors from '../../constants/Colors';
import { rf, wp, hp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import images from '../../assets/Images/images';
import TexinputWithLabel from '../common/TexinputWithLabel';
import ClickToOpenModal from '../common/ClickToOpenModal';
import SelectorWithModals from '../Modals/SelectorWithModals';
import { qty } from '../../utils/Hardcodedata';
import PrimaryButton from '../atoms/PrimaryButton';

const AddressModal = ({
  visible,
  onClose,
  data,
  selectedIndex,
  onSelect,
  onAddNew,
  onEdit,
  onDelete,
  indexloading,
  deletloading,
  qtyData,
  qtyInputVisble,
  DoneButtonvisble,
  handlesubmit,
  valueQty,
  loading,
  disable,
}) => {
  const listdata = data?.data;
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
          {qtyInputVisble === true ? (
            <>
              <View
                style={{
                  backgroundColor: Colors?.white,
                  borderTopLeftRadius: 20,
                  borderTopRightRadius: 20,

                  alignItems: 'center',
                  paddingVertical: 7,
                }}
              >
                <AppText
                  Title={'Enter AC Details'}
                  style={{
                    color: Colors?.black,
                    fontFamily: Fonts?.Jakarta600,
                    fontSize: rf(15),
                  }}
                />
              </View>

              <SelectorWithModals
                marginBottom={15}
                data={qty}
                onSelect={qtyData}
                value={valueQty}
                label={'How many old ACs do you want to sell? '}
                modalTitle={'Select How Many Sell Old Ac'}
                downarrowVisible={true}
              />
            </>
          ) : null}

          <View style={styles.headerRow}>
            <AppText style={styles.modalTitle} Title={'Add new Address'} />

            <TouchableOpacity onPress={onAddNew}>
              <AppText Title={'+ Add New'} style={styles.addNewText} />
            </TouchableOpacity>
          </View>

          <FlatList
            style={{ marginTop: 8 }}
            showsVerticalScrollIndicator={false}
            data={listdata}
            renderItem={({ item, index }) => (
              <TouchableOpacity
                onPress={() => onSelect(item?._id, index)}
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
                {item?.isDefault === true ? (
                  <Image
                    source={images?.deafult}
                    style={{
                      width: wp(15),
                      height: wp(15),
                      position: 'absolute',
                      right: 0,
                    }}
                  />
                ) : null}

                <View style={styles.row}>
                  {indexloading === index ? (
                    <ActivityIndicator color={Colors?.primary} size={'small'} />
                  ) : (
                    <Image
                      source={
                        item?.isDefault === true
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
                    Title={`+44 ${data?.phoneNumber}`}
                    style={styles.phone}
                  />

                  <View style={styles.iconRow}>
                    <TouchableOpacity
                      style={{ marginRight: 15 }}
                      onPress={() => onEdit(item)}
                    >
                      <Image
                        source={images?.editicon}
                        style={{ width: 18, height: 18 }}
                      />
                    </TouchableOpacity>
                    {deletloading === index ? (
                      <ActivityIndicator
                        color={Colors?.primary}
                        size={'small'}
                      />
                    ) : (
                      <TouchableOpacity
                        onPress={() => onDelete(item?._id, index)}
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
            )}
          />
          {DoneButtonvisble === true ? (
            <PrimaryButton
              disabled={disable}
              title={'Done'}
              onPress={handlesubmit}
              loading={loading}
            />
          ) : null}
        </View>
      </View>
    </Modal>
  );
};

export default AddressModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },

  modalContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: hp(60),
    paddingBottom: 25,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  modalTitle: {
    fontSize: rf(13),
    fontFamily: Fonts?.Jakarta500,
  },

  addNewText: {
    color: Colors?.primary,
    fontFamily: Fonts?.Jakarta700,
    fontSize: rf(14),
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

  row: {
    flexDirection: 'row',
    alignItems: 'center',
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
  },

  phone: {
    marginLeft: 25,
    marginTop: 15,
    color: Colors?.black,
    fontSize: rf(12),
    fontFamily: Fonts?.Jakarta500,
  },

  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
