// hooks/useProfile.js

import { useCallback, useEffect, useState } from 'react';
import { getMyProfile } from '../services/userService';

const useProfile = () => {
  const [profileData, setProfileData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  console.log(profileData, 'l');

  useEffect(() => {
    getProfileDetails();
  }, []);
  const getProfileDetails = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await getMyProfile();
      setProfileData(res?.data?.data || {});
      return res?.data?.data;
    } catch (err) {
      console.log('Profile API Error:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    profileData,
    loading,
    error,
    getProfileDetails,
  };
};

export default useProfile;
