import React from "react";
import { topApps } from "../Data/TopAppsData";
import { useNavigate } from "react-router-dom";

const formatNumberShort = (n) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return `${n}`;
};

const TopApps = () => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate("/appdetails")}
      className="py-16 px-4 bg-gray-50 text-center"
    >
      <h2 className="text-3xl font-bold mb-5 text-gray-800">Trending Apps</h2>
      <p className="text-gray-600 mb-8">
        Explore All Trending Apps on the Market developed by us.
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {topApps.map((app) => (
          <div
            key={app.id}
            onClick={() => navigate(`/apps/${app.id}`)}
            className="cursor-pointer bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition"
          >
            <img
              src={app.image}
              alt={app.title}
              className="w-full h-40 object-contain mb-4"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/assets/placeholder.png";
              }}
            />
            <h3 className="text-sm font-semibold text-gray-800 mb-2">
              {app.title}
            </h3>
            <div className="flex justify-between items-center mt-4">
              {/* Downloads */}
              <div className="flex items-center gap-2 bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-semibold">
                <i className="fa-solid fa-download"></i>
                {formatNumberShort(app.reviews)}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 bg-orange-100 text-orange-500 px-3 py-1 rounded-full text-sm font-semibold">
                <i className="fa-solid fa-star"></i>
                {app.ratingAvg.toFixed(1)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Show All Button */}
      <button
        onClick={() => navigate("/apps")}
        className="mt-10 btn bg-gradient-to-br from-purple-700 to-purple-400 gap-2 hover:bg-purple-700 text-white font-semibold  py-2 px-6 transition"
      >
        Show All
      </button>
    </div>
  );
};

export default TopApps;
