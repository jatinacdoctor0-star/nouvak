import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

export const useSplash = () => {
  const navigation = useNavigation();
  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    try {
      const accessToken = await AsyncStorage.getItem('accessToken');
      console.log(accessToken);
      if (
        accessToken &&
        accessToken !== 'null' &&
        accessToken !== 'undefined'
      ) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'BottomNavigation' }],
        });
      } else {
        setTimeout(() => {
          navigation.replace('Login');
        }, 3000);
      }
    } catch (error) {}
  };
};
