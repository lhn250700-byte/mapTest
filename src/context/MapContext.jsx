import { createContext, useContext, useEffect, useState } from 'react';
import supabase from '../utils/supabase';

const MapContext = createContext();

export const useMap = () => {
  return useContext(MapContext);
};

export const MapProvider = ({ children }) => {
  const [location, setLocation] = useState({
    center: {
      lat: 33.5563,
      lng: 126.79581,
    },
    isPanto: true,
    err: null,
  });
  const [hospital, setHospital] = useState([]);

  useEffect(() => {
    const getCurrentPosition = () => {
      if (navigator) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const { latitude: lat, longitude: lng } = pos.coords;
            console.log('lat', lat, 'lng', lng);
            setLocation((prev) => ({
              ...prev,
              center: { lat, lng },
            }));
          },
          (err) => {
            setLocation((prev) => ({
              ...prev,
              err: err.message,
            }));
          }
        );
      }
    };

    const fetch = async () => {
      let { data, error } = await supabase.from('hospital').select('*');
      console.log(data);
      if (error) console.error('error', error.message);
      else setHospital(data);
    };
    fetch();
    getCurrentPosition();
  }, []);

  const value = {
    location,
    hospital,
    setLocation,
  };
  return <MapContext.Provider value={value}>{children}</MapContext.Provider>;
};
