import { TripProvider } from "./context/TripContext";
import SearchBar from "./components/SearchBar";
import Map from "./components/Map";
import WeatherCard from "./components/WeatherCard";
import AttractionsCard from "./components/AttractionsCard";

const App = () => {
  return (
    <TripProvider>
      <div className="flex flex-col h-screen bg-white">
        {/* Title */}
        <header className="p-4 bg-blue-600 shadow-md">
          <h1 className="text-3xl font-bold text-center text-white uppercase tracking-wide">
            Explore Easy:<br></br> Your Smart Trip Companion
          </h1>
        </header>
        <div className="p-4 border-b border-gray-200">
          <SearchBar />
        </div>
        <div className="flex flex-1 flex-col md:flex-row">
          <div className="flex-[0.7] min-h-[300px]">
            <Map />
          </div>

          <div className="flex-[0.3] bg-gray-50 p-4 overflow-auto border-l border-gray-200 space-y-4">
            <WeatherCard />
            <AttractionsCard />
          </div>
        </div>
      </div>
    </TripProvider>
  );
};

export default App;
