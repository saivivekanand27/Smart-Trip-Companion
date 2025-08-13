import React, { useState, useContext } from "react";
import { TripContext } from "../context/TripContext";

const SearchBar = () => {
  const { setTripData, setAttractions } = useContext(TripContext);
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");

  const handleSearch = async () => {
    if (!destination || !date) {
      alert("Please select a destination and a date");
      return;
    }

    try {
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(destination)}`
      );
      const geoData = await geoRes.json();

      if (!geoData.length) {
        alert("Location not found!");
        return;
      }

      const lat = parseFloat(geoData[0].lat);
      const lng = parseFloat(geoData[0].lon);
      const apiKey = "74de48abbbc04288a0595056251205";
      const weatherRes = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${lat},${lng}&days=3`
      );
      const weatherData = await weatherRes.json();

      if (!weatherData.forecast || !weatherData.forecast.forecastday) {
        alert("No forecast data found");
        return;
      }

      const forecastDay = weatherData.forecast.forecastday.find(f => f.date === date);
      if (!forecastDay) {
        alert("No weather data for selected date");
        return;
      }
      const attractionsRes = await fetch(
        `https://en.wikipedia.org/w/api.php?action=query&list=geosearch&gscoord=${lat}|${lng}&gsradius=10000&gslimit=10&format=json&origin=*`
      );
      const attractionsData = await attractionsRes.json();
      const attractionsList = attractionsData?.query?.geosearch || [];

      setTripData({
        destination,
        coordinates: [lat, lng],
        weather: forecastDay,
      });
      setAttractions(attractionsList);

    } catch (error) {
      console.error("Search Error:", error);
      alert("Something went wrong. Check console for details.");
    }
  };
  const today = new Date();
  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 3);

  return (
    <div className="p-4 bg-white shadow flex gap-2 items-center">
      <input
        type="text"
        placeholder="Enter destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        className="border p-2 rounded w-1/2"
      />
      <input
        type="date"
        value={date}
        min={today.toISOString().split("T")[0]}
        max={maxDate.toISOString().split("T")[0]}
        onChange={(e) => setDate(e.target.value)}
        className="border p-2 rounded"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
