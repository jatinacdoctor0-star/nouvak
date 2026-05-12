import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Text, Dimensions, Image } from 'react-native';
import * as Animatable from 'react-native-animatable';
import Colors from '../../constants/Colors';
import { rf, wp } from '../../utils/Responvie';
import images from '../../assets/Images/images';
import { Fonts } from '../../constants/Fonts';

const { width } = Dimensions.get('window');

const TopToast = ({ message, visible, onHide }) => {
  const toastRef = useRef(null);

  useEffect(() => {
    if (visible) {
      toastRef.current?.slideInDown(400);

      setTimeout(() => {
        toastRef.current?.slideOutUp(400);
        setTimeout(() => {
          onHide && onHide();
        }, 400);
      }, 2500);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Animatable.View ref={toastRef} style={styles.container}>
      <Image
        source={images?.Doneicons}
        style={{ width: wp(8), height: wp(8) }}
        resizeMode="contain"
      />
      <Text allowFontScaling={false} style={styles.text}>
        {message}
      </Text>
    </Animatable.View>
  );
};

export default TopToast;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 30,
    borderWidth: 1,
    borderColor: Colors?.borderColor,
    alignSelf: 'center',
    width: wp(90),
    padding: 15,
    borderRadius: 10,
    backgroundColor: Colors?.white,
    elevation: 5,
    zIndex: 999,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,

    // Android shadow
    elevation: 4,
  },
  text: {
    color: Colors?.black,
    fontSize: rf(14),
    fontFamily: Fonts?.Jakarta600,
    marginLeft: 8,
  },
});
