import React, { createContext, useContext, useState } from 'react';

const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [isServiceable, setIsServiceable] = useState(true);
  const [location, setLocation] = useState(null);
  return (
    <LocationContext.Provider
      value={{
        selectedLocation,
        setSelectedLocation,
        isServiceable,
        setIsServiceable,
        location,
        setLocation,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => useContext(LocationContext);
