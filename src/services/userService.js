import apiClient, { baseUrl } from './apiClient';
import { apiRequest } from './apiHandler';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const loginUser = data => {
  return apiRequest({
    method: 'POST',
    url: '/api/v1/user/login',
    data,
  });
};
export const verifyOtp = data => {
  return apiRequest({
    method: 'POST',
    url: '/api/v1/user/verify-otp',
    data,
  });
};

export const GetHome = async screen => {
  console.log(screen, 'screen anem,');
  try {
    const res = await apiClient.get(`/api/v1/home?type=USER&screen=${screen}`);
    return { success: true, data: res.data };
  } catch (e) {
    return { success: false, message: e.message };
  }
};
export const refreshTokenApi = async refreshToken => {
  console.log(refreshToken, ' refrest toke APi tek aAya');
  return apiClient.post('/api/v1/user/refresh', {
    refreshToken,
  });
};
export const AddToCart = async data => {
  return apiRequest({
    method: 'POST',
    url: '/api/v1/cart/add',
    data,
  });
};
export const updateCartQty = async (id, action) => {
  console.log(id, 'loioioio');
  return apiRequest({
    method: 'PATCH',
    url: `/api/v1/item/${id}`,
    data: {
      action, // "INCREMENT" | "DECREMENT"
    },
  });
};

export const getMyCart = async () => {
  console.log('🔥 MyCart API calling...');
  const token = await AsyncStorage.getItem('accessToken');

  try {
    const response = await fetch(`${baseUrl}/api/v1/my-cart`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    console.log('✅ MyCart Data:', data);

    return {
      success: true,
      data: data,
    };
  } catch (error) {
    console.log('❌ Fetch Error:', error);

    return {
      success: false,
      message: error.message,
    };
  }
};
export const getBrandList = async () => {
  try {
    // const token = await AsyncStorage.getItem('accessToken');
    const token = await AsyncStorage.getItem('accessToken');

    const response = await fetch(`${baseUrl}/api/v1/user/brand/list`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    console.log('✅ my address Data:', data);

    return {
      success: true,
      data: data,
    };
  } catch (error) {
    console.log('❌ Fetch Error:', error);

    return {
      success: false,
      message: error.message,
    };
  }
};
export const deleteNotification = async id => {
  console.log(id, ',.eri id aa ');

  return apiRequest({
    method: 'DELETE',
    url: `${baseUrl}/api/v1/user/notifications`,
  });
};
export const deleteAllNotification = async => {
  return apiRequest({
    method: 'DELETE',
    url: `${baseUrl}/api/v1/user/notifications/${id}`,
  });
};
export const getNotifcation = async () => {
  try {
    // const token = await AsyncStorage.getItem('accessToken');
    const token = await AsyncStorage.getItem('accessToken');

    const response = await fetch(
      `${baseUrl}/api/v1/user/notifications?page=1&limit=10`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const data = await response.json();

    return {
      success: true,
      data: data,
    };
  } catch (error) {
    console.log('❌ Fetch Error:', error);

    return {
      success: false,
      message: error.message,
    };
  }
};
export const getMyAddress = async () => {
  try {
    // const token = await AsyncStorage.getItem('accessToken');
    const token = await AsyncStorage.getItem('accessToken');

    const response = await fetch(`${baseUrl}/api/v1/user/addresses`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    console.log('✅ my address Data:', data);

    return {
      success: true,
      data: data,
    };
  } catch (error) {
    console.log('❌ Fetch Error:', error);

    return {
      success: false,
      message: error.message,
    };
  }
};
export const addNewaddress = async data => {
  return apiRequest({
    method: 'POST',
    url: '/api/v1/user/address/add-edit',
    data,
  });
};
export const adddefault = async id => {
  return apiRequest({
    method: 'PUT',
    url: `/api/v1/user/address/set-default/${id}`,
  });
};
export const AddressUpdate = data => {
  return apiRequest({
    method: 'PUT',
    url: '/api/v1/user/update',
    data,
  });
};
export const checkout = async data => {
  return apiRequest({
    method: 'POST',
    url: '/api/v1/cart/checkout',
    data,
  });
};
export const addressdelete = async id => {
  return apiRequest({
    method: 'DELETE',
    url: `/api/v1/user/address/delete/${id}`,
  });
};
export const createEnquiry = data => {
  return apiRequest({
    method: 'POST',
    url: `/api/v1/user/enquiry/create`,
    data,
  });
};

export const getMyProfile = async () => {
  console.log('🔥 My prifle API calling...');

  try {
    // const token = await AsyncStorage.getItem('accessToken');
    const token = await AsyncStorage.getItem('accessToken');

    const response = await fetch(`${baseUrl}/api/v1/user/profile`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    console.log('✅ my profile Data:', data);

    return {
      success: true,
      data: data,
    };
  } catch (error) {
    console.log('❌ Fetch Error:', error);

    return {
      success: false,
      message: error.message,
    };
  }
};
