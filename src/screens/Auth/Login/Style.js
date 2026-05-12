import { StyleSheet } from 'react-native';
import Colors from '../../../constants/Colors';
import { Fonts } from '../../../constants/Fonts';
import { hp, rf, wp } from '../../../utils/Responvie';
export const styles = StyleSheet.create({
  HeaderText: {
    color: Colors?.text,
    fontSize: rf(32),
    fontFamily: Fonts?.Jakarta700,
    alignSelf: 'center',
    marginTop: hp(14),
  },
  TtileText: {
    color: Colors?.labelColor,
    fontSize: rf(22),
    fontFamily: Fonts?.Jakarta600,
    alignSelf: 'center',
    marginTop: 15,
  },
  headphoneIcon: {
    width: wp(35),
    height: wp(35),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: 30,
  },
  Noramlextdesign: {
    color: Colors?.text,
    fontSize: rf(12),
    fontFamily: Fonts?.Jakarta600,
    marginTop: 10,
  },
  labelText: {
    color: Colors?.labelColor,
    fontFamily: Fonts?.Jakarta400,
    fontSize: rf(10.5),
    marginTop: 5,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  codeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors?.borderColor,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 100,
  },
  icon: {
    width: wp(7.2),
    height: wp(7.2),
    resizeMode: 'contain',
  },
  codeText: {
    color: Colors?.text,
    marginLeft: 5,
    fontFamily: Fonts?.Jakarta400,
    fontSize: rf(14),
  },

  inputContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors?.borderColor,
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 8 : 3,
    justifyContent: 'center',
  },
  input: {
    fontSize: rf(14),
    color: Colors?.text,
    fontFamily: Fonts?.Jakarta400,
    padding: 0,
    height: Platform.OS === 'ios' ? wp(7.2) : wp(9),
  },
  error: { color: 'red', fontFamily: Fonts?.Jakarta300, fontSize: rf(10) },
});
