import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import disastersData from "../data/disaster.json";

const iconColors = {
  Earthquake: "red",
  Flood: "blue",
  Wildfire: "orange",
  Cyclone: "green",
};

const createIcon = (color) =>
  new L.DivIcon({
    className: "custom-icon",
    html: `<div style="
      background-color: ${color};
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 2px solid white;
      box-shadow: 0 0 10px ${color};
    "></div>`,
  });

function MapPage() {
  const [filteredType, setFilteredType] = useState("All");
  const [disasters, setDisasters] = useState([]);

  useEffect(() => {
    setDisasters(disastersData);
  }, []);

  const handleFilter = (type) => {
    setFilteredType(type);
  };

  const filteredData =
    filteredType === "All"
      ? disasters
      : disasters.filter((d) => d.type === filteredType);

  return (
    <div className="w-full min-h-screen bg-black text-white flex flex-col items-center py-6">
      <h1 className="text-3xl font-bold mb-6 tracking-wide">
        🌍 Global Disaster Map
      </h1>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-4 mb-6">
        {["All", "Earthquake", "Flood", "Wildfire", "Cyclone"].map((type) => (
          <button
            key={type}
            onClick={() => handleFilter(type)}
            className={`px-5 py-2 rounded-full border border-white/30 backdrop-blur-md text-sm font-medium transition-all ${
              filteredType === type
                ? "bg-white/20 shadow-lg scale-105"
                : "hover:bg-white/10"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Map Section */}
      <div className="w-[80%] h-[80vh] rounded-3xl overflow-hidden border border-white/20 shadow-xl">
        <MapContainer
          center={[20, 0]}
          zoom={2}
          scrollWheelZoom={true}
          className="h-full w-full"
          style={{ backgroundColor: "black" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="© OpenStreetMap contributors"
          />

          {filteredData.map((disaster) => (
            <Marker
              key={disaster.id}
              position={[disaster.lat, disaster.lng]}
              icon={createIcon(iconColors[disaster.type] || "gray")}
            >
              <Popup>
                <div className="text-black">
                  <h3 className="font-bold">{disaster.type}</h3>
                  <p className="text-sm">{disaster.description}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    📍 {disaster.location}
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}

export default MapPage;
