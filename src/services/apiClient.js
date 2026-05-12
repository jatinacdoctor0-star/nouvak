// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { refreshTokenApi } from './userService';

// const apiClient = axios.create({
//   // baseURL: 'http:192.168.1.9:3000', // change this
//   baseURL: 'https://demo-versale.onrender.com', // change this
//   timeout: 100000000,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // ✅ Request Interceptor (Token attach)
// // apiClient.interceptors.request.use(
// //   async config => {
// //     console.log('CONFIG:', config);
// //     if (!config.skipAuth) {
// //       const token = await AsyncStorage.getItem('accessToken');

// //       if (token) {
// //         config.headers.Authorization = `Bearer ${token}`;
// //       }
// //     }

// //     console.log('REQUEST:', config);
// //     return config;
// //   },

// //   error => Promise.reject(error),
// // );

// apiClient.interceptors.request.use(
//   async config => {
//     try {
//       console.log('CONFIG BEFORE:', config);

//       // 👇 ensure headers exist
//       config.headers = {
//         ...config.headers,
//       };

//       // 👇 skipAuth check
//       if (!config.skipAuth) {
//         const token = await AsyncStorage.getItem('accessToken');
//         // console.log(token, 'final token ');
//         if (token) {
//           config.headers.Authorization = `Bearer ${token}`;
//         }
//       }

//       console.log('CONFIG AFTER:', config);
//       return config;
//     } catch (err) {
//       console.log('INTERCEPTOR ERROR:', err);
//       return config; // 👈 request break nahi hona chahiye
//     }
//   },
//   error => {
//     console.log('INTERCEPTOR REJECT ERROR:', error);
//     return Promise.reject(error);
//   },
// );

// apiClient.interceptors.response.use(
//   response => {
//     console.log('RESPONSE:', response);
//     return response;
//   },
//   async error => {
//     const originalRequest = error.config;

//     console.log('ERROR:', error?.response);

//     // ✅ 401 aaya → refresh token call
//     if (error?.response?.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;

//       try {
//         const refreshToken = await AsyncStorage.getItem('refreshToken');

//         if (!refreshToken) {
//           throw new Error('No refresh token');
//         }

//         // 🔥 refresh API call
//         const res = await refreshTokenApi(refreshToken);

//         const newAccessToken = res?.data?.accessToken;

//         // ✅ new token save karo
//         await AsyncStorage.setItem('accessToken', newAccessToken);

//         // ✅ header update karo
//         originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

//         // ✅ failed request dubara hit karo
//         return apiClient(originalRequest);
//       } catch (err) {
//         console.log('Refresh Token Failed', err);

//         // ❌ logout case
//         await AsyncStorage.clear();

//         // navigation to login (optional)
//         // navigation.replace('Login');

//         return Promise.reject(err);
//       }
//     }

//     return Promise.reject(error);
//   },
// );

// export default apiClient;

import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { refreshTokenApi } from './userService';
import { useNavigation } from '@react-navigation/native';
import { Alert } from 'react-native';

// export const baseUrl = 'https://demo-versale.onrender.com';
export const baseUrl = 'https://hematoid-autohypnotic-rey.ngrok-free.dev';

const apiClient = axios.create({
  baseURL: baseUrl, //render free server
  // baseURL: 'https://hematoid-autohypnotic-rey.ngrok-free.dev', //local real time console
  // baseURL: 'https://demo-versale.onrender.com', //proud
  timeout: 100000000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 🔥 Refresh handling variables
let isRefreshing = false;
let refreshSubscribers = [];

// ✅ Call all pending requests after token refresh
const onRefreshed = token => {
  refreshSubscribers.forEach(cb => cb(token));
  refreshSubscribers = [];
};

// ✅ Add failed requests to queue
const addSubscriber = cb => {
  refreshSubscribers.push(cb);
};

const navigation = useNavigation();
//
// ================= REQUEST INTERCEPTOR =================
//
apiClient.interceptors.request.use(
  async config => {
    try {
      if (!config.skipAuth) {
        const token = await AsyncStorage.getItem('accessToken');

        if (token) {
          config.headers = {
            ...config.headers,
            Authorization: `Bearer ${token}`,
          };
        }
      }

      return config;
    } catch (err) {
      console.log('REQUEST INTERCEPTOR ERROR:', err);
      return config;
    }
  },
  error => Promise.reject(error),
);

//
// ================= RESPONSE INTERCEPTOR =================
//
apiClient.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;

    console.log('API ERROR:', error?.response?.data);

    // ✅ If 401 → Refresh token
    if (error?.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise(resolve => {
          addSubscriber(token => {
            originalRequest.headers = {
              ...originalRequest.headers,
              Authorization: `Bearer ${token}`,
            };
            resolve(apiClient(originalRequest));
          });
        });
      }

      isRefreshing = true;

      try {
        const refreshToken = await AsyncStorage.getItem('refreshToken');
        console.log(refreshToken, 'refrest tonek ');
        if (!refreshToken) {
          throw new Error('No refresh token found');
        }

        // 🔥 Call refresh API (skipAuth IMPORTANT)
        const res = await refreshTokenApi(refreshToken, {
          skipAuth: true,
        });

        const newAccessToken = res?.data?.accessToken;
        if (!newAccessToken) {
          throw new Error('No access token received');
        }

        // ✅ Save new token
        await AsyncStorage.setItem('accessToken', newAccessToken);

        // ✅ Update default headers
        apiClient.defaults.headers.common[
          'Authorization'
        ] = `Bearer ${newAccessToken}`;

        // ✅ Retry all queued requests
        onRefreshed(newAccessToken);

        isRefreshing = false;

        // ✅ Retry original request
        originalRequest.headers = {
          ...originalRequest.headers,
          Authorization: `Bearer ${newAccessToken}`,
        };

        return apiClient(originalRequest);
      } catch (err) {
        console.log('REFRESH TOKEN FAILED:', err);

        isRefreshing = false;

        // ❌ Logout
        await AsyncStorage.clear();
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  },
);

export default apiClient;
