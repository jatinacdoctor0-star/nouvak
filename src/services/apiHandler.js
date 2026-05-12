import { Alert } from 'react-native';
import apiClient from './apiClient';

export const apiRequest = async ({
  method = 'GET',
  url,
  data = {},
  params = {},
  skipAuth = false,
}) => {
  try {
    const response = await apiClient({
      method,
      url,
      data,
      params,
      skipAuth,
    });
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    Alert?.alert(error?.message);

    console.log(error, 'pppppp');
    return {
      success: false,
      message:
        error?.response?.data?.message ||
        error.message ||
        'Something went wrong',
      status: error?.response?.status,
    };
  }
};
