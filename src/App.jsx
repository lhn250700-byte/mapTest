import { Map, MapMarker } from 'react-kakao-maps-sdk';
import { useMap } from './context/MapContext';

const App = () => {
  const { location, hospital } = useMap();
  console.log(location.center);

  return (
    <Map
      center={location.center}
      isPanto={location.isPanto}
      level={3}
      style={{ width: '100%', height: '100vh' }}
    >
      {hospital.map((v, i) => {
        return (
          <MapMarker
            position={{ lat: v.h_lat, lng: v.h_long }}
            key={i}
            image={{
              src: 'https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/markerStar.png', // 마커이미지의 주소입니다
              size: {
                width: 24,
                height: 35,
              }, // 마커이미지의 크기입니다
            }}
          >
            <div style={{ color: '#000' }}>{v.h_name}</div>
          </MapMarker>
        );
      })}
    </Map>
  );
};

export default App;
