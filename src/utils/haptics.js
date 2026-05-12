import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

const hapticOptions = {
  enableVibrateFallback: true, // iOS fallback
  ignoreAndroidSystemSettings: false,
};

export const triggerHaptic = (type = 'impactLight') => {
  ReactNativeHapticFeedback.trigger(type, hapticOptions);
};
