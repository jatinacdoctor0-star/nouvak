import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText from '../atoms/AppText';
import Colors from '../../constants/Colors';
import { Fonts } from '../../constants/Fonts';
import { rf } from '../../utils/Responvie';
import * as Animatable from 'react-native-animatable';

const StatsCard = ({ servicesCount = 0, earnedAmount = 0 }) => {
  return (
    <View style={styles.container}>
      {/* Left Box */}
      <Animatable.View animation={'fadeInLeft'} style={styles.leftBox}>
        <AppText Title={servicesCount.toString()} style={styles.number} />
        <AppText Title={'Services Booked'} style={styles.label} />
      </Animatable.View>

      {/* Right Box */}
      <Animatable.View animation={'fadeInRight'} style={styles.rightBox}>
        <AppText Title={`£ ${earnedAmount}`} style={styles.number} />
        <AppText Title={'Earned through refer'} style={styles.label} />
      </Animatable.View>
    </View>
  );
};

export default StatsCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors?.white,
    borderRadius: 16,
    marginTop: 15,
  },
  leftBox: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    borderRightWidth: 1,
    borderRightColor: '#E9F4FA',
  },
  rightBox: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  number: {
    color: Colors?.primary,
    fontSize: rf(21),
    fontFamily: Fonts?.Jakarta600,
  },
  label: {
    color: Colors?.labelColor,
    fontSize: rf(12),
    fontFamily: Fonts?.Jakarta400,
    marginTop: 2,
  },
});
