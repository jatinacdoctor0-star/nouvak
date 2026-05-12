import React from 'react';
import { TouchableOpacity, View, Image, StyleSheet, Alert } from 'react-native';
import AppText from '../atoms/AppText';
import Colors from '../../constants/Colors';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';

const ActionCard = ({
  title = 'Title',
  leftIcon,
  rightText,
  rightIcon,
  onPress,
  showAlert = false,
}) => {
  const handlePress = () => {
    if (showAlert) {
      Alert.alert(
        '🚀 This feature is currently under development. Stay tuned!',
      );
    } else if (onPress) {
      onPress();
    }
  };

  return (
    <TouchableOpacity onPress={handlePress} style={styles.container}>
      <View style={styles.leftContainer}>
        <Image source={leftIcon} style={styles.leftIcon} />
        <AppText Title={title} style={styles.title} />
      </View>

      <View style={styles.rightContainer}>
        {rightText && <AppText Title={rightText} style={styles.rightText} />}
        {rightIcon && <Image source={rightIcon} style={styles.rightIcon} />}
      </View>
    </TouchableOpacity>
  );
};

export default ActionCard;

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    marginTop: 15,
    backgroundColor: Colors.white,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftIcon: {
    width: wp(6),
    height: wp(6),
  },
  rightIcon: {
    width: wp(5),
    height: wp(5),
  },
  title: {
    color: Colors.text,
    fontSize: rf(11),
    fontFamily: Fonts.Jakarta400,
    marginLeft: 10,
  },
  rightText: {
    color: '#166692',
    fontFamily: Fonts.Jakarta600,
    fontSize: rf(13),
    marginRight: 5,
  },
});
