import React, { useContext } from "react";
import { TripContext } from "../context/TripContext";

const AttractionsCard = () => {
  const { attractions } = useContext(TripContext);

  if (!attractions.length) return null;

  return (
    <div className="bg-white shadow rounded p-4 mt-4">
      <h2 className="text-lg font-semibold mb-2">Nearby Attractions</h2>
      <ul className="space-y-2 max-h-64 overflow-y-auto">
        {attractions.map((place, idx) => (
          <li key={idx} className="border-b pb-1">
            <a
              href={place.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              {place.title}
            </a>
            <span className="text-gray-500 text-sm ml-2">
              {/* ({place.distance} m away) */}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AttractionsCard;
