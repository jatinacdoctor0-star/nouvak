import {
  FlatList,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  Touchable,
  View,
} from 'react-native';
import React, { useState } from 'react';
import MainContainer from '../../components/common/MainContainer';
import Header from '../../components/atoms/Header';
import useHomeApi from '../../hooks/useHomeApi';
import AutoSlider from '../../components/common/AutoSlider';
import AppText from '../../components/atoms/AppText';
import TexinputWithLabel from '../../components/common/TexinputWithLabel';
import Colors from '../../constants/Colors';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import SelectorWithModals from '../../components/Modals/SelectorWithModals';
import {
  ageOfBoiler,
  BoilerCondition,
  BoilerData,
  BoilerTechnologyData,
} from '../../utils/Hardcodedata';
import Userdescription from '../../components/templates/Userdescription';
import SlotBookingModal from '../../components/Modals/SlotBookingModal';
import ClickToOpenModal from '../../components/common/ClickToOpenModal';
import ImagePickerWithPreview from '../../components/common/ImagePickerWithPreview';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import BrandSlectContainer from '../../components/common/BrandSlectContainer';
import AddressModal from '../../components/templates/AddressModal';
import useCartScreen from '../../hooks/useCartScreen';
import useCreateEnquiry from './useCreateEnquiry';
import CompleteModal from '../../components/Modals/CompleteModal';
const Requestaquote = ({ route }) => {
  const [errors, setErrors] = useState({});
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
  const validateFields = () => {
    let tempErrors = {};

    // Brand
    if (!brand?.trim()) {
      tempErrors.brand = 'Brand is required';
    }

    // Boiler Type
    if (!BoilerType?.trim()) {
      tempErrors.boilerType = 'Boiler Type is required';
    }

    // Capacity
    if (!KW?.trim()) {
      tempErrors.capacity = 'Capacity is required';
    }

    // Age of Boiler
    if (!AgeOfBoiler?.trim()) {
      tempErrors.age = 'Age of Boiler is required';
    }

    // Condition
    if (!BolierCondition?.trim()) {
      tempErrors.condition = 'Condition is required';
    }
    if (!BolierTechnology?.trim()) {
      tempErrors.BolierTechnology = 'Boiler Technology is required';
    }

    // Photos
    if (images?.length === 0) {
      tempErrors.photos = 'Please upload photos';
    }

    // Date & Time
    if (!SelcetdDataAndTime?.date || !SelcetdDataAndTime?.slot) {
      tempErrors.slot = 'Please select date & time';
    }

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };
  const [loadng, setloadng] = useState(false);
  const NaigatedData = route?.params;

  const [datePickerMOdal, setdatePickerMOdal] = useState(false);
  const address = defaultAddress?.data?.find(item => item?.isDefault === true);

  const { data } = useHomeApi('OLD_BOILER');

  const [SelectModal, setSelectModal] = useState('');
  const [BoilerType, setBoilerType] = useState('');
  const [KW, setKW] = useState('');
  const [AgeOfBoiler, setAgeOfBoiler] = useState('');
  const [BolierCondition, setBolierCondition] = useState('');
  const [BolierTechnology, setBolierTechnology] = useState('');
  const [SelcetdDataAndTime, setSelcetdDataAndTime] = useState({
    date: '',
    slot: '',
  });
  const [CompleteModalVisbile, setCompleteModalVisbile] = useState(false);
  const [brand, setbrand] = useState('');
  const [images, setImages] = useState([]);
  const [qty, setqty] = useState('');
  const createPayload = () => ({
    addressId: address?._id,
    slot: SelcetdDataAndTime?.slot,
    date: SelcetdDataAndTime?.date,
    subType: 'OLD_BOILER',
    oldBoilerDetails: [
      {
        brand: brand,
        model: SelectModal,
        boilerType: BoilerType,
        capacity: KW,
        age: AgeOfBoiler,
        condition: BolierCondition,
        technology: BolierTechnology,
        quantity: qty,
        photos: [
          'https://res.cloudinary.com/dfdszaroc/image/upload/v1778149439/closeup_view_raccoon_animal_underwater_funny_wallpaper_background_4k_hd_animals-3840x2160_wfcfax.jpg',
          'https://res.cloudinary.com/dfdszaroc/image/upload/v1778149439/closeup_view_raccoon_animal_underwater_funny_wallpaper_background_4k_hd_animals-3840x2160_wfcfax.jpg',
        ],
      },
    ],
  });
  console.log(createPayload(), 'pooo');
  const { loading: apiLoading, submitEnquiry } = useCreateEnquiry();
  const [Addrespickermodal, setAddrespickermodal] = useState(false);
  const [Requestdata, setRequestdata] = useState({});
  const handleSubmit = () => {
    const payload = createPayload();

    submitEnquiry(payload, data => {
      setAddrespickermodal(false);
      setSelectModal('');
      setCompleteModalVisbile(true);
      setRequestdata(data);
    });
  };
  return (
    <>
      <MainContainer padinhh={0}>
        <View style={{ paddingHorizontal: 12 }}>
          <Header title={NaigatedData?.name} />
          <View style={{ marginBottom: Platform.OS === 'ios' ? 0 : 0 }}>
            {data?.map((item, index) => {
              if (item?.section === 'TOP') {
                return <AutoSlider key={index} Data={item?.items} />;
              }

              return null;
            })}
          </View>

          <AppText
            Title={'Fill your AC details'}
            style={{
              color: Colors?.text,
              fontSize: rf(14),
              marginTop: 15,
              fontFamily: Fonts?.Jakarta600,
            }}
          />
        </View>

        <View
          style={{
            marginTop: 10,
            backgroundColor: Colors?.white,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            paddingHorizontal: 12,
            paddingBottom: 15,
          }}
        >
          <BrandSlectContainer
            downarrowVisible={true}
            SelectData={brand || 'Daikin'}
            onSelect={e => {
              setbrand(e?.name);

              setErrors(prev => ({
                ...prev,
                brand: '',
              }));
            }}
          />
          {errors?.brand ? (
            <Text style={styles.errorText}>{errors.brand}</Text>
          ) : null}
          <TexinputWithLabel
            Label={'Model (Optional)'}
            PlaceHolder={'LG US-Q19YNZE'}
            textInputValue={SelectModal}
            onChangeText={e => setSelectModal(e)}
          />

          <SelectorWithModals
            data={BoilerData}
            value={BoilerType || 'System'}
            label={'Boiler Type'}
            modalTitle={'Select Boiler Type'}
            downarrowVisible={true}
            onSelect={e => {
              setBoilerType(e);

              setErrors(prev => ({
                ...prev,
                boilerType: '',
              }));
            }}
          />
          {errors?.boilerType ? (
            <Text style={styles.errorText}>{errors.boilerType}</Text>
          ) : null}
          <TexinputWithLabel
            Label={'Capacity (kw)'}
            PlaceHolder={'28'}
            textInputValue={KW}
            onChangeText={e => {
              setKW(e);

              setErrors(prev => ({
                ...prev,
                capacity: '',
              }));
            }}
          />

          {errors?.capacity ? (
            <Text style={styles.errorText}>{errors.capacity}</Text>
          ) : null}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View>
              <SelectorWithModals
                inputBoxStyle={{ width: wp(45) }}
                data={ageOfBoiler || '1-3 years'}
                onSelect={e => {
                  setAgeOfBoiler(e);

                  setErrors(prev => ({
                    ...prev,
                    age: '',
                  }));
                }}
                value={AgeOfBoiler || '0'}
                label={'Age of Boiler'}
                modalTitle={'Select Age of Boiler'}
                downarrowVisible={true}
              />
              {errors?.age ? (
                <Text style={styles.errorText}>{errors.age}</Text>
              ) : null}
            </View>
            <View>
              <SelectorWithModals
                inputBoxStyle={{ width: wp(45) }}
                data={BoilerCondition}
                // onSelect={e => setBolierCondition(e)}
                onSelect={e => {
                  setBolierCondition(e);

                  setErrors(prev => ({
                    ...prev,
                    condition: '',
                  }));
                }}
                value={BolierCondition || 'Bad'}
                label={'Condition'}
                modalTitle={'Select Condition of Boiler'}
                downarrowVisible={true}
              />
              {errors?.condition ? (
                <Text style={styles.errorText}>{errors.condition}</Text>
              ) : null}
            </View>
          </View>

          <SelectorWithModals
            data={BoilerTechnologyData}
            onSelect={e => {
              setBolierTechnology(e);

              setErrors(prev => ({
                ...prev,
                BolierTechnology: '',
              }));
            }}
            value={BolierTechnology || 'System'}
            label={'Boiler Technology'}
            modalTitle={'Select Boiler Technology'}
            downarrowVisible={true}
          />
          {errors?.BolierTechnology ? (
            <Text style={styles.errorText}>{errors.BolierTechnology}</Text>
          ) : null}

          <ImagePickerWithPreview
            images={images}
            setImages={data => {
              setImages(data);

              setErrors(prev => ({
                ...prev,
                photos: '',
              }));
            }}
            multiple={true}
            showCamera={true}
            title={'Upload Photos (Front, Back, and Serial Number)'}
          />
          {errors?.photos ? (
            <Text style={styles.errorText}>{errors.photos}</Text>
          ) : null}
          <ClickToOpenModal
            downarrowVisible={true}
            Label={'Preferred Inspection Date & Time'}
            SelectData={
              SelcetdDataAndTime?.date
                ? `${SelcetdDataAndTime?.date} ${SelcetdDataAndTime?.slot}`
                : 'Select Date And Time'
            }
            HandlePress={() => setdatePickerMOdal(true)}
          />
          {errors?.slot ? (
            <Text style={styles.errorText}>{errors.slot}</Text>
          ) : null}
          <SlotBookingModal
            visible={datePickerMOdal}
            onClose={() => setdatePickerMOdal(false)}
            onProceed={data => setSelcetdDataAndTime(data)}
          />
        </View>

        <View style={{ paddingHorizontal: 12 }}>
          <Userdescription />
        </View>
      </MainContainer>
      <PrimaryButton
        title={'Add Address'}
        style={styles?.bitton}
        onPress={() => {
          const isValid = validateFields();

          if (isValid) {
            setAddrespickermodal(true);
          }
        }}
      />
      <AddressModal
        disable={!qty || Number(qty) === 0}
        loading={apiLoading}
        DoneButtonvisble={true}
        handlesubmit={handleSubmit}
        valueQty={qty || '0'}
        qtyInputVisble={true}
        qtyData={e => setqty(e)}
        indexloading={defaultLoading}
        visible={Addrespickermodal}
        onClose={() => setAddrespickermodal(false)}
        data={defaultAddress}
        selectedIndex={selectedIndex}
        onSelect={(id, index) => {
          handleDefaultAddress(id, index);
          // setIsAddressChanged(true);
          // setAddrespickermodal(false);

          handleDefaultAddress(id, index);
        }}
        onAddNew={() => {
          navigation.navigate('Addnewaddress');
          setAddrespickermodal(false);
        }}
        onDelete={(id, index) => handledelete(id, index)}
        deletloading={AddressDeleetLoading}
      />
      <CompleteModal
        visible={CompleteModalVisbile}
        onSubmit={() => navigation?.goBack('')}
        handleViewDetails={() => {
          navigation?.replace('ViewSellOldBoiler', Requestdata);
          setCompleteModalVisbile(false);
        }}
        onClose={() => setCompleteModalVisbile(false)}
      />
    </>
  );
};

export default Requestaquote;

const styles = StyleSheet.create({
  bitton: {
    position: 'absolute',
    bottom: 30,
    // marginHorizontal: 20,
    width: wp(90),
    alignSelf: 'center',
  },
  bottomButtonContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 20 : 10,
    left: 12,
    right: 12,
    backgroundColor: Colors.white,
    paddingVertical: 10,
  },
  errorText: {
    color: 'red',
    fontSize: rf(11),
    marginTop: 4,
    marginLeft: 4,
    fontFamily: Fonts?.Jakarta500,
  },
});
