import React, { useState } from "react";
import { useInstalledApps } from "../hooks/useInstalledApps";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const formatNumberShort = (n) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return `${n}`;
};

const MyInstallation = () => {
  const { installedApps, uninstallApp } = useInstalledApps();
  const [sortOrder, setSortOrder] = useState("high");

  const sortedApps = [...installedApps].sort((a, b) =>
    sortOrder === "high" ? b.size - a.size : a.size - b.size
  );

  const handleUninstall = (id, title) => {
    uninstallApp(id);
    toast.info(`${title} has been uninstalled.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800">
          Your Installed Apps
        </h1>
        <p className="text-gray-600 mt-2">
          Explore All Trending Apps on the Market developed by us.
        </p>
      </header>

      <div className="flex justify-between">
        {" "}
        <div className="text-gray-700 font-semibold mb-4">
          <span className="text-xl">{installedApps.length}</span>
          <span className="ml-2 text-lg text-black-500">Apps Found</span>
        </div>
        {/* Sort Dropdown */}
        <div className="flex justify-end mb-6">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border border-gray-300 rounded px-4 py-2 text-sm focus:ring-2 focus:ring-purple-300"
          >
            <option value="high">Sort by size: High-Low</option>
            <option value="low">Sort by size: Low-High</option>
          </select>
        </div>
      </div>

      {/* Installed Apps Grid */}
      {sortedApps.length === 0 ? (
        <div className="text-center text-gray-500 py-20">
          No apps installed.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedApps.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-xl shadow-md p-5 flex flex-col justify-between hover:shadow-lg transition"
            >
              <img
                src={app.image}
                alt={app.title}
                className="w-full h-32 object-contain mb-4"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/assets/placeholder.png";
                }}
              />
              <h3 className="text-lg font-semibold text-gray-800 text-center mb-2">
                {app.title}
              </h3>

              {/* Stats Row */}
              <div className="flex items-center justify-between text-sm text-gray-600 mt-2">
                <span className="flex items-center gap-1">
                  <i className="fa-solid fa-download text-green-600"></i>
                  {formatNumberShort(app.downloads)}
                </span>
                <span className="flex items-center gap-1">
                  <i className="fa-solid fa-star text-yellow-500"></i>
                  {app.ratingAvg.toFixed(1)}
                </span>
                <span className="flex items-center gap-1">
                  <i className="fa-solid fa-file text-purple-500"></i>
                  {app.size} MB
                </span>
              </div>

              {/* Uninstall Button */}
              <button
                onClick={() => handleUninstall(app.id, app.title)}
                className="mt-4 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-full text-sm font-semibold"
              >
                Uninstall
              </button>
            </div>
          ))}
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default MyInstallation;
