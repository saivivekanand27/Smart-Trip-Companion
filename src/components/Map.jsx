import React, { useContext } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { TripContext } from "../context/TripContext";

const redIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

const ChangeView = ({ center, zoom }) => {
  const map = useMap();
  if (center) map.setView(center, zoom);
  return null;
};

const Map = () => {
  const { tripData } = useContext(TripContext);
  const defaultCenter = [20, 78];

  return (
    <MapContainer
      center={tripData.coordinates || defaultCenter}
      zoom={tripData.coordinates ? 10 : 4}
      style={{ height: "100vh", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
      />
      {tripData.coordinates && (
        <>
          <ChangeView center={tripData.coordinates} zoom={10} />
          <Marker position={tripData.coordinates} icon={redIcon}>
            <Popup>{tripData.destination}</Popup>
          </Marker>
        </>
      )}
    </MapContainer>
  );
};

export default Map;
