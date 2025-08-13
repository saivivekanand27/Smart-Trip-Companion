import React, { useContext } from "react";
import SearchBar from "../components/SearchBar";
import Map from "../components/Map";
import WeatherCard from "../components/WeatherCard";
import { TripContext } from "../context/TripContext";

const TripPlanner = () => {
  const { weather } = useContext(TripContext);

  return (
    <div className="p-4 h-screen flex flex-col bg-white">
      {/* Page Title */}
      <div className="mb-4">
        <h1 className="text-3xl font-bold text-center text-blue-600">
          Trip Planner
        </h1>
      </div>
      <SearchBar />
      <div className="mt-4 flex flex-1 gap-4">
        <div className="w-[70%] h-full">
          <Map />
        </div>
        <div className="w-[30%] h-full">
          {weather ? (
            <WeatherCard weather={weather} />
          ) : (
            <div className="bg-gray-100 p-4 rounded shadow h-full flex items-center justify-center">
              <p className="text-gray-500">Search to see weather</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TripPlanner;
