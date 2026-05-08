import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  FlatList,
  Pressable,
  Image,
} from 'react-native';
import PrimaryButton from '../atoms/PrimaryButton';
import AppText from '../atoms/AppText';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import Colors from '../../constants/Colors';
import images from '../../assets/Images/images';

const SlotBookingModal = ({
  visible,
  onClose,
  onProceed,
  AddressData = [],
  loading,
}) => {
  const address = AddressData?.data?.find(item => item?.isDefault === true);

  const formatDate = date => {
    const year = date.getFullYear();
    const month = `${date.getMonth() + 1}`.padStart(2, '0');
    const day = `${date.getDate()}`.padStart(2, '0');

    return `${year}-${month}-${day}`;
  };

  const handleProceed = () => {
    const slotMap = {
      first: 'FIRST_HALF',
      second: 'SECOND_HALF',
    };

    onProceed({
      date: formatDate(selectedDate),
      slot: slotMap[selectedSlot],
    });

    onClose();
  };

  const today = new Date();
  const flatListRef = useRef();

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedSlot, setSelectedSlot] = useState('first');

  // Generate dates
  const generateDates = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let dates = [];
    for (let i = 1; i <= daysInMonth; i++) {
      dates.push(new Date(year, month, i));
    }
    return dates;
  };

  // Memoized dates (IMPORTANT)
  const dates = useMemo(() => generateDates(), [currentMonth]);

  // Reset when modal opens
  useEffect(() => {
    if (visible) {
      setSelectedDate(today);
      setSelectedSlot('first');
      setCurrentMonth(new Date(today.getFullYear(), today.getMonth(), 1));
    }
  }, [visible]);

  // Auto scroll to selected date (center)
  useEffect(() => {
    if (!visible) return;

    const index = dates.findIndex(
      d => d.toDateString() === selectedDate.toDateString(),
    );

    if (index !== -1 && flatListRef.current) {
      setTimeout(() => {
        flatListRef.current?.scrollToIndex({
          index: index,
          animated: true,
          viewPosition: 0.5,
        });
      }, 100);
    }
  }, [selectedDate, currentMonth, visible, dates]);

  // Disable past dates
  const isPastDate = date => {
    return (
      date < new Date(today.getFullYear(), today.getMonth(), today.getDate())
    );
  };

  const getMonthYear = () => {
    return currentMonth.toLocaleString('default', {
      month: 'long',
      year: 'numeric',
    });
  };

  const getDayName = date => {
    return date.toLocaleString('default', { weekday: 'short' });
  };

  // const handleProceed = () => {
  //   onProceed({
  //     date: selectedDate,
  //     slot: selectedSlot,
  //   });
  //   onClose();
  // };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.container} onPress={() => {}}>
          {/* Header */}
          {address && (
            <View
              style={[
                styles.card,
                {
                  borderWidth: 1,
                  borderColor: Colors?.primary,
                },
              ]}
            >
              <Image
                source={images?.deafult}
                style={{
                  width: wp(15),
                  height: wp(15),
                  position: 'absolute',
                  right: 0,
                }}
              />

              <View style={styles.row}>
                <Image
                  source={images?.radiocheck}
                  style={{ width: 20, height: 20 }}
                  resizeMode="contain"
                />

                <AppText Title={address?.ownerName} style={styles.name} />

                <View style={styles.tag}>
                  <AppText Title={address?.saveAs} style={styles.tagText} />
                </View>
              </View>

              <AppText Title={address?.street} style={styles.street} />

              <AppText Title={address?.landmark} style={styles.landmark} />
            </View>
          )}
          {/* Header */}

          <AppText style={styles.title} Title={'Book a slot'} />

          {/* Month */}
          <View style={styles.monthRow}>
            <TouchableOpacity
              onPress={() =>
                setCurrentMonth(
                  new Date(
                    currentMonth.getFullYear(),
                    currentMonth.getMonth() - 1,
                    1,
                  ),
                )
              }
            >
              <Text>{'<'}</Text>
            </TouchableOpacity>

            <Text style={styles.monthText}>{getMonthYear()}</Text>

            <TouchableOpacity
              onPress={() =>
                setCurrentMonth(
                  new Date(
                    currentMonth.getFullYear(),
                    currentMonth.getMonth() + 1,
                    1,
                  ),
                )
              }
            >
              <Text>{'>'}</Text>
            </TouchableOpacity>
          </View>

          {/* Dates */}
          <FlatList
            ref={flatListRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            data={dates}
            keyExtractor={(item, index) => index.toString()}
            getItemLayout={(data, index) => ({
              length: 70,
              offset: 52 * index,
              index,
            })}
            style={{ marginTop: 15 }}
            onScrollToIndexFailed={info => {
              flatListRef.current?.scrollToOffset({
                offset: info.index * 70,
                animated: true,
              });
            }}
            renderItem={({ item }) => {
              const isSelected =
                item.toDateString() === selectedDate.toDateString();
              const disabled = isPastDate(item);

              return (
                <TouchableOpacity
                  disabled={disabled}
                  onPress={() => setSelectedDate(item)}
                  style={[
                    styles.dateBox,
                    isSelected && styles.selected,
                    disabled && styles.disabled,
                  ]}
                >
                  <AppText
                    Title={item?.getDate()}
                    style={{
                      color: Colors?.text,
                      fontSize: rf(13),
                      fontFamily: Fonts?.Jakarta700,
                    }}
                  />
                  <AppText
                    Title={`${getDayName(item)}`}
                    style={{
                      color: Colors?.black,
                      fontSize: rf(13),
                      fontFamily: Fonts?.Jakarta400,
                    }}
                  />
                </TouchableOpacity>
              );
            }}
          />

          <AppText
            Title={'Time'}
            style={{
              color: Colors?.black,
              fontSize: rf(13.5),
              fontFamily: Fonts?.Jakarta600,
              marginTop: 20,
            }}
          />
          {/* Time Slots */}
          <View style={styles.timeRow}>
            <TouchableOpacity
              onPress={() => setSelectedSlot('first')}
              style={[styles.slot, selectedSlot === 'first' && styles.selected]}
            >
              <AppText
                Title={'First Half'}
                style={{
                  color: Colors?.text,
                  fontFamily: Fonts?.Jakarta600,
                  fontSize: rf(13),
                }}
              />
              <AppText style={styles.slotTime} Title={'10:00 AM - 02:00 PM'} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setSelectedSlot('second')}
              style={[
                styles.slot,
                selectedSlot === 'second' && styles.selected,
              ]}
            >
              <Text>Second Half</Text>
              <Text style={styles.slotTime}>02:00 PM - 08:00 PM</Text>
            </TouchableOpacity>
          </View>

          {/* Proceed */}
          <PrimaryButton
            title={'Proceed'}
            onPress={handleProceed}
            style={{ marginTop: 20 }}
            loading={loading}
          />
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default SlotBookingModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.3)',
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
  container: {
    // height: '35%',
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 15,
  },
  title: {
    textAlign: 'left',
    fontSize: rf(16),
    marginTop: 12,
    fontFamily: Fonts?.Jakarta700,
  },
  monthRow: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
    marginHorizontal: 50,
  },
  monthText: {
    fontSize: rf(15),
    fontFamily: Fonts?.Jakarta500,
    color: Colors?.black,
  },
  dateBox: {
    padding: 10,
    borderWidth: 1,
    marginBottom: 10,
    borderRadius: 10,
    marginRight: 8,
    alignItems: 'center',
    shadowColor: '#000',
    backgroundColor: Colors?.white,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  selected: {
    borderColor: Colors?.primary,
    backgroundColor: Colors?.white,
    borderWidth: 2,
  },
  disabled: {
    opacity: 0.3,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  slot: {
    width: '48%',
    padding: 10,
    borderWidth: 1,
    borderRadius: 12,
    shadowColor: '#000',
    backgroundColor: Colors?.white,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  slotTime: {
    fontSize: rf(12),
    fontFamily: Fonts?.Jakarta500,
    marginTop: 5,
    color: Colors?.iconGray,
  },
  btn: {
    marginTop: 20,
    backgroundColor: 'purple',
    padding: 12,
    borderRadius: 25,
    alignItems: 'center',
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
