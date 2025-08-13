import React, { useContext } from "react";
import { TripContext } from "../context/TripContext";

const WeatherCard = () => {
  const { tripData } = useContext(TripContext);

  if (!tripData.weather) {
    return <div className="p-4">No weather data. Search for a destination.</div>;
  }

  const { date, day } = tripData.weather;

  return (
    <div className="p-4 bg-white shadow rounded w-full md:w-2/3">
      <h2 className="text-lg font-bold mb-2">{tripData.destination}</h2>
      <p>Date: {date}</p>
      <p>Temperature: {day.avgtemp_c}°C</p>
      <p>Condition: {day.condition.text}</p>
      <img src={day.condition.icon} alt={day.condition.text} />
    </div>
  );
};

export default WeatherCard;
