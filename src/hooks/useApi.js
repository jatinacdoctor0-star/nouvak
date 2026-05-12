import { useState } from 'react';
import { Alert } from 'react-native';

const useApi = apiFunction => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const request = async (...args) => {
    setLoading(true);
    setError(null);

    const response = await apiFunction(...args);

    if (response.success) {
      setData(response.data);
    } else {
      setError(response?.message);
      // Alert?.alert(response?.message);
    }

    setLoading(false);
    return response;
  };

  return { loading, data, error, request };
};

export default useApi;
