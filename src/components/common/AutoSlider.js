import React, { useEffect, useRef, useState } from 'react';
import { View, FlatList, Image, Dimensions, StyleSheet } from 'react-native';
import { wp } from '../../utils/Responvie';
import Colors from '../../constants/Colors';

const { width } = Dimensions.get('window');

const AutoSlider = ({ Data = [] }) => {
  // console.log(Data, 'lililili');
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  // console.log(Data, '???????');

  // ✅ Auto Scroll
  // useEffect(() => {
  //   if (!Data.length) return;

  //   const interval = setInterval(() => {
  //     let nextIndex = currentIndex + 1;

  //     if (nextIndex >= Data.length) {
  //       nextIndex = 0;
  //     }

  //     flatListRef.current?.scrollToIndex({
  //       index: nextIndex,
  //       animated: true,
  //     });

  //     setCurrentIndex(nextIndex);
  //   }, 3000);

  //   return () => clearInterval(interval);
  // }, [currentIndex, Data]);
  useEffect(() => {
    if (!Data.length) return;

    const interval = setInterval(() => {
      setCurrentIndex(prevIndex => {
        let nextIndex = prevIndex + 1;

        if (nextIndex >= Data.length) {
          nextIndex = 0;
        }

        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });

        return nextIndex;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [Data.length]);
  // ✅ Prevent crash
  const getItemLayout = (_, index) => ({
    length: width,
    offset: width * index,
    index,
  });

  const renderItem = ({ item }) => {
    // console.log(item, 'lkjh');
    // agar section nahi hai

    return <Image source={{ uri: item?.mediaUrl }} style={styles.image} />;

    // <Image source={{ uri: item.mediaUrl }} style={styles.image} />;
  };

  return (
    <View>
      <FlatList
        style={{ borderRadius: 20, marginTop: 15 }}
        ref={flatListRef}
        data={Data}
        renderItem={renderItem}
        keyExtractor={(item, index) => item._id + index} // ✅ fix
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        getItemLayout={getItemLayout}
        onMomentumScrollEnd={e => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
      />

      {/* ✅ Pagination */}
      {Data.length > 1 && (
        <View style={styles.pagination}>
          {Data.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, currentIndex === index && styles.activeDot]}
            />
          ))}
        </View>
      )}
    </View>
  );
};

export default AutoSlider;

const styles = StyleSheet.create({
  image: {
    width: wp(100),
    alignSelf: 'center',
    height: wp(40), // 👈 thoda better ratio
    resizeMode: 'cover',
    borderRadius: 10, // 👈 optional UI improvement
  },
  pagination: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: 8,
  },
  dot: {
    height: 7,
    width: 7,
    borderRadius: 4,
    backgroundColor: '#f3cde4ff',
    margin: 4,
  },
  activeDot: {
    backgroundColor: Colors?.primary,
    width: 8,
    height: 8,
  },
});
