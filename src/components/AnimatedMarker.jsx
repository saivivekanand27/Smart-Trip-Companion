import React from "react";
import { Marker, Popup } from "react-leaflet";
import L from "leaflet";
import markerIcon from "../assets/marker-icon.png";

const AnimatedMarker = ({ position, text }) => {
  const customIcon = new L.Icon({
    iconUrl: markerIcon,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
    className: "drop-marker",
  });

  return (
    <Marker position={position} icon={customIcon}>
      <Popup>{text}</Popup>
    </Marker>
  );
};

export default AnimatedMarker;
