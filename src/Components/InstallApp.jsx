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
      {/* Header section*/}
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800">
          Your Installed Apps
        </h1>
        <p className="text-gray-600 mt-2">
          Explore All Trending Apps on the Market developed by us.
        </p>
      </header>

      {/* Top section */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        <div className="text-gray-700 font-semibold">
          <span className="text-xl">{installedApps.length}</span>
          <span className="ml-2 text-lg text-black-500">Apps Found</span>
        </div>
        <div className="w-full md:w-auto">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="w-full md:w-auto border border-gray-300 rounded px-4 py-2 text-sm focus:ring-2 focus:ring-purple-300"
          >
            <option value="high">Sort by Size: High-Low</option>
            <option value="low">Sort by Size: Low-High</option>
          </select>
        </div>
      </div>

      {/* Installed apps list part */}
      {sortedApps.length === 0 ? (
        <div className="text-center text-gray-500 py-20">
          No apps installed.
        </div>
      ) : (
        <div className="space-y-6">
          {sortedApps.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-xl shadow-md p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:shadow-lg transition"
            >
              {/* App image part */}
              <img
                src={app.image}
                alt={app.title}
                className="w-20 h-20 sm:w-24 sm:h-24 object-contain bg-gray-100 rounded-lg p-2 mx-auto sm:mx-0"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/assets/placeholder.png";
                }}
              />

              {/* App info part */}
              <div className="flex-1 text-center sm:text-left px-2 sm:px-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {app.title}
                </h3>
                <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-gray-600 font-medium">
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
              </div>

              {/* Uninstall button */}
              <div className="text-center sm:text-right">
                <button
                  onClick={() => handleUninstall(app.id, app.title)}
                  className="btn bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-1/2 text-sm font-semibold w-full sm:w-auto"
                >
                  Uninstall
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default MyInstallation;
