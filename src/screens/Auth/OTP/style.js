import { StyleSheet } from 'react-native';
import Colors from '../../../constants/Colors';
import { Fonts } from '../../../constants/Fonts';
import { hp, rf, wp } from '../../../utils/Responvie';
export const styles = StyleSheet.create({
  HeaderText: {
    color: Colors?.text,
    fontSize: rf(24),
    fontFamily: Fonts?.Jakarta600,
    alignSelf: 'center',
    marginTop: hp(10),
  },
  headphoneIcon: {
    width: wp(35),
    height: wp(35),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: 30,
  },
  EnterOtpverfiy: {
    alignSelf: 'flex-start',
    fontSize: rf(13),
    marginTop: hp(5),
    fontFamily: Fonts?.Jakarta600,
  },
  EnterOtpverfiy: {
    alignSelf: 'flex-start',
    fontSize: rf(13),
    marginTop: hp(5),
    fontFamily: Fonts?.Jakarta600,
    color: Colors?.text,
  },
  fourDigitCode: {
    alignSelf: 'flex-start',
    fontSize: rf(13),
    marginTop: 10,
    fontFamily: Fonts?.Jakarta600,
    color: Colors?.labelColor,
  },
  Submit: {
    marginTop: hp(4),
  },
  resendText: {
    color: Colors?.primary,
    fontSize: rf(13),
    marginTop: 10,
    fontFamily: Fonts?.Jakarta600,
    alignSelf: 'center',
  },
});
