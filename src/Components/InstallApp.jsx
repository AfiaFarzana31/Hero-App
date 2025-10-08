import React, { useState } from "react";
import { useInstalledApps } from "../hooks/useInstalledApps";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const MyInstallation = () => {
  const { installedApps, uninstallApp } = useInstalledApps();
  const [sortOrder, setSortOrder] = useState("high");

  const sortedApps = [...installedApps].sort((a, b) =>
    sortOrder === "high" ? b.downloads - a.downloads : a.downloads - b.downloads
  );

  const handleUninstall = (id, title) => {
    uninstallApp(id);
    toast.info(`${title} has been uninstalled.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold">Your Installed Apps</h1>
        <p className="text-gray-600 mt-2">
          Explore All Trending Apps on the Market developed by us.
        </p>
      </header>

      {/* Sort Dropdown */}
      <div className="flex justify-end mb-6">
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border border-gray-300 rounded px-4 py-2 text-sm"
        >
          <option value="high">Sort by Downloads: High-Low</option>
          <option value="low">Sort by Downloads: Low-High</option>
        </select>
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
              className="bg-white rounded-lg shadow-md p-4 flex flex-col justify-between"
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
              <h3 className="text-lg font-semibold text-gray-800 text-center">
                {app.title}
              </h3>
              <div className="flex justify-between mt-4 text-sm text-gray-600">
                <span>📥 {app.downloads.toLocaleString()}</span>
                <span>⭐ {app.ratingAvg.toFixed(1)}</span>
                <span>💾 {app.size} MB</span>
              </div>
              <button
                onClick={() => handleUninstall(app.id, app.title)}
                className="mt-4 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-full text-sm font-semibold"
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
