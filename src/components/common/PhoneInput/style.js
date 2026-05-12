import { Platform, StyleSheet } from 'react-native';
import Colors from '../../../constants/Colors';
import { rf, wp } from '../../../utils/Responvie';
import { Fonts } from '../../../constants/Fonts';

export const styles = StyleSheet.create({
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
    ...(Platform.OS === 'android' && {
      textAlignVertical: 'center',
    }),
  },
});
