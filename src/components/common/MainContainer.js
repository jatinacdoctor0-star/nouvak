import {
  Keyboard,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '../../constants/Colors';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
const MainContainer = ({ children, padinhh = 12 }) => {
  return (
    <SafeAreaView
      style={{
        backgroundColor: Colors?.background,
        flex: 1,
        paddingHorizontal: padinhh,
        paddingBottom: 0,
      }}
    >
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      {/* {Platform.OS === 'ios' ? (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <KeyboardAwareScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ flexGrow: 1 }}
            enableOnAndroid
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            extraScrollHeight={70}
            enableAutomaticScroll={true}
            enableResetScrollToCoords={false}
            keyboardOpeningTime={0}
          >
            {children}
          </KeyboardAwareScrollView>
        </TouchableWithoutFeedback>
      ) : (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          // keyboardDismissMode="interactive"
          // keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
          automaticallyAdjustKeyboardInsets={false} // iOS fix
        >
          {children}
        </ScrollView>
      )} */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAwareScrollView
          // scrollEnabled={scrollEnabled}
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1 }}
          enableOnAndroid={true} // 🔥 important
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          extraScrollHeight={100} // thoda increase karo
        >
          {children}
        </KeyboardAwareScrollView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

export default MainContainer;

const styles = StyleSheet.create({});
