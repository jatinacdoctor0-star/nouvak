import {
  Alert,
  Animated,
  FlatList,
  Image,
  PanResponder,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

import React, { useEffect, useRef, useState } from 'react';

import MainContainer from '../../components/common/MainContainer';
import Header from '../../components/atoms/Header';

import {
  getNotifcation,
  deleteNotification,
  deleteAllNotification,
} from '../../services/userService';

import AppText from '../../components/atoms/AppText';

import { Fonts } from '../../constants/Fonts';
import { rf, wp } from '../../utils/Responvie';
import Colors from '../../constants/Colors';
import PrimaryButton from '../../components/atoms/PrimaryButton';

const SwipeItem = ({ item, handleDelete, getTimeAgo }) => {
  const translateX = useRef(new Animated.Value(0)).current;
  const rowHeight = useRef(new Animated.Value(1)).current;

  const closeSwipe = () => {
    Animated.timing(translateX, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start();
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > 10;
      },

      onPanResponderMove: (_, gestureState) => {
        let newValue = gestureState.dx;

        // LEFT LIMIT
        if (newValue < -80) {
          newValue = -80;
        }

        // RIGHT LIMIT
        if (newValue > 0) {
          newValue = 0;
        }

        translateX.setValue(newValue);
      },

      onPanResponderRelease: (_, gestureState) => {
        // OPEN DELETE
        if (gestureState.dx < -20) {
          Animated.timing(translateX, {
            toValue: -80,
            duration: 180,
            useNativeDriver: true,
          }).start();
        } else {
          closeSwipe();
        }
      },
    }),
  ).current;

  // DELETE WITH HIDE ANIMATION
  const onDelete = () => {
    closeSwipe();

    Animated.timing(rowHeight, {
      toValue: 0,
      duration: 250,
      useNativeDriver: false,
    }).start(() => {
      handleDelete(item?._id);
    });
  };

  return (
    <Animated.View
      style={{
        marginTop: 12,
        transform: [{ scaleY: rowHeight }],
        opacity: rowHeight,
      }}
    >
      {/* DELETE BUTTON */}
      <TouchableOpacity style={styles.deleteContainer} onPress={onDelete}>
        <Image
          source={{
            uri: 'https://res.cloudinary.com/dfdszaroc/image/upload/v1778247110/Delete_tpe8vz.png',
          }}
          style={{ width: wp(8), height: wp(8) }}
        />
      </TouchableOpacity>

      {/* SWIPE CARD */}
      <Animated.View
        style={[
          styles.card,
          {
            transform: [{ translateX }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        <View style={{ width: wp(65) }}>
          <AppText Title={item?.title} style={styles.title} />

          <AppText Title={item?.text} style={styles.desc} />
        </View>

        <AppText Title={getTimeAgo(item?.updatedAt)} style={styles.age} />
      </Animated.View>
    </Animated.View>
  );
};

const Notification = () => {
  const [Data, setData] = useState({
    data: [],
    count: 0,
  });

  useEffect(() => {
    getNotofaction();
  }, []);

  const getNotofaction = async () => {
    try {
      const res = await getNotifcation();

      console.log(res, 'lo');

      if (res?.success === true) {
        setData(res?.data);
      } else {
        Alert.alert(res?.message);
      }
    } catch (e) {
      console.log(e);
    }
  };

  // DELETE API
  const handleDelete = async id => {
    try {
      const res = await deleteNotification(id);

      if (res?.success) {
        const updatedData = Data?.data?.filter(item => item?._id !== id);

        setData({
          ...Data,
          data: updatedData,
          count: updatedData?.length,
        });
      } else {
        Alert.alert(res?.message);
      }
    } catch (e) {
      console.log(e);
    }
  };

  const getTimeAgo = date => {
    const now = new Date();
    const past = new Date(date);

    const diffMs = now - past;

    const seconds = Math.floor(diffMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) {
      return `${seconds} sec ago`;
    } else if (minutes < 60) {
      return `${minutes} min ago`;
    } else if (hours < 24) {
      return `${hours} hr ago`;
    } else {
      return `${days} days ago`;
    }
  };

  const [loadng, setloadng] = useState(false);
  const handleDeleteAll = async () => {
    try {
      Alert.alert(
        'Delete All',
        'Are you sure you want to delete all notifications?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Delete',
            onPress: async () => {
              setloadng(true);
              try {
                const res = await deleteAllNotification();

                if (res?.success) {
                  setData({
                    data: [],
                    count: 0,
                  });

                  // Alert.alert('All notifications deleted');
                } else {
                  Alert.alert(res?.message);
                }
              } catch (e) {
                console.log(e);
              } finally {
                setloadng(false);
              }
            },
          },
        ],
      );
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <MainContainer>
      <Header title={'Notification'} />

      {Data?.data?.length === 0 ? (
        <View style={styles.emptyContainer}>
          <AppText
            Title={'No notifications available'}
            style={styles.emptyText}
          />
        </View>
      ) : (
        <>
          <FlatList
            data={Data?.data}
            keyExtractor={item => item?._id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <SwipeItem
                item={item}
                handleDelete={handleDelete}
                getTimeAgo={getTimeAgo}
              />
            )}
          />
          <PrimaryButton
            style={{ marginTop: 10 }}
            loading={loadng}
            title={'Delete All Notifcations'}
            onPress={handleDeleteAll}
          />
        </>
      )}
    </MainContainer>
  );
};

export default Notification;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors?.white,
    borderRadius: 12,
  },

  deleteContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 80,
    backgroundColor: 'red',
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: rf(12),
    fontFamily: Fonts?.Jakarta600,
    color: Colors?.black,
  },

  desc: {
    fontSize: rf(11),
    marginTop: 7,
    fontFamily: Fonts?.Jakarta400,
    color: Colors?.labelColor,
  },

  age: {
    alignSelf: 'baseline',
    color: '#8E9097',
    fontFamily: Fonts?.Jakarta400,
    fontSize: rf(10),
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyText: {
    fontFamily: Fonts?.Jakarta500,
    fontSize: rf(16),
    color: Colors?.black,
  },
});
