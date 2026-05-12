import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Appnavigator from './src/navigation/Appnavigator';
import { LocationProvider } from './src/context/LocationContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';
const App = () => {
  return (
    <LocationProvider>
      <SafeAreaProvider>
        <Appnavigator />
      </SafeAreaProvider>
    </LocationProvider>
  );
};
export default App;
const styles = StyleSheet.create({});
