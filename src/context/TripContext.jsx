import React, { createContext, useState } from "react";

export const TripContext = createContext();
export const TripProvider = ({ children }) => {
  const [tripData, setTripData] = useState({
    destination: "",
    coordinates: null,
    weather: null,
  });

  const [attractions, setAttractions] = useState([]);

  return (
    <TripContext.Provider
      value={{
        tripData,
        setTripData,
        attractions,
        setAttractions,
      }}
    >
      {children}
    </TripContext.Provider>
  );
};
