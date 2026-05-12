import { StyleSheet } from 'react-native';
import Colors from '../../../constants/Colors';
import { wp } from '../../../utils/Responvie';
export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors?.background,
  },
  nouvakLogo: {
    width: wp(40),
    height: wp(40),
    marginBottom: 20,
  },
  logoStyle: { width: wp(60), height: wp(7.8) },
});
