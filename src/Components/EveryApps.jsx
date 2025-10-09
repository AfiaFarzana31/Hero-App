import React, { useMemo, useState, useEffect } from "react";
import { appsData } from "../Data/AllAppsData";
import { useNavigate } from "react-router-dom";

const formatNumberShort = (n) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return `${n}`;
};

const EveryApps = () => {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return appsData;
    return appsData.filter((a) => a.title.toLowerCase().includes(term));
  }, [q]);

  useEffect(() => {
    if (q.trim() && filtered.length === 0) {
      navigate("/appError");
    }
  }, [filtered, q, navigate]);

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto">
      {/* Title Section */}
      <header className="mb-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">Our All Applications</h1>
        <p className="text-gray-600 mt-2">
          Explore All Apps on the Market developed by us. We code for Millions.
        </p>
      </header>

      {/* Search + States */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        <div className="text-gray-700 font-semibold">
          <span className="text-xl">({appsData.length})</span>
          <span className="ml-2 text-lg text-black-500">Apps Found</span>
        </div>

        <div className="w-full md:w-1/2">
          <label className="relative block">
            <span className="sr-only">Search apps</span>
            <div className="relative w-full md:w-full">
              <input
                type="text"
                value={q}
                onChange={(e) => {
                  const value = e.target.value;
                  setQ(value);
                  setLoading(true);

                  // Simulate async filtering delay
                  setTimeout(() => {
                    setLoading(false);
                  }, 300); // adjust delay if needed
                }}
                placeholder="Search Apps"
                className="pl-10 placeholder:text-gray-400 w-full rounded-lg border border-gray-50 py-3 px-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
              <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            </div>

            <button
              onClick={() => setQ("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-gray-500"
            >
              Clear
            </button>
          </label>
        </div>
      </div>

      {/* Apps Grid */}
      {loading ? (
        <div className="py-20 text-center text-purple-500 font-semibold">
          <i className="fa-solid fa-spinner animate-spin text-2xl"></i>
          <p className="mt-2">Searching apps...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-20 text-center text-gray-500">No App Found</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((app) => (
            <article
              key={app.id}
              onClick={() => navigate(`/appdetails/${app.id}`)}
              className="cursor-pointer bg-white rounded-lg p-4 shadow-sm hover:shadow-lg transition flex flex-col"
            >
              <div className="flex-shrink-0 flex items-center justify-center">
                <img
                  src={app.image}
                  alt={app.title}
                  className="w-full h-40 object-contain mb-4"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/assets/placeholder.png";
                  }}
                />
              </div>

              <div className="mt-3 flex-1 text-center">
                <h3 className="text-sm font-semibold text-gray-800">
                  {app.title}
                </h3>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2 bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-semibold">
                  <i className="fa-solid fa-download"></i>
                  {formatNumberShort(app.reviews)}
                </div>

                <div className="flex items-center gap-2 bg-orange-100 text-orange-500 px-3 py-1 rounded-full text-sm font-semibold">
                  <i className="fa-solid fa-star"></i>
                  {app.ratingAvg.toFixed(1)}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default EveryApps;
