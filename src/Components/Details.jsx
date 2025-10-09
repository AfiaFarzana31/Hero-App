import React from "react";
import { useParams } from "react-router-dom";
import { appsData } from "../Data/AllAppsData";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useInstalledApps } from "../hooks/useInstalledApps";
import reviewIcon from "../assets/icon-review.png";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const formatNumberShort = (n) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return `${n}`;
};

// Install Button
const InstallButton = ({ app }) => {
  const { installApp, isInstalled } = useInstalledApps();

  const handleInstall = () => {
    installApp(app);
    toast.success(`${app.title} installed successfully!`);
  };

  return (
    <button
      onClick={handleInstall}
      disabled={isInstalled(app.id)}
      className={`mt-4 px-6 py-2 font-semibold transition ${
        isInstalled(app.id)
          ? "btn bg-gray-400 text-white cursor-not-allowed"
          : "btn bg-green-500 hover:bg-green-600 gap-2 text-white font-semibold rounded-1/2 py-2 px-6 transition"
      }`}
    >
      <div className="gap-2">
        <span>{isInstalled(app.id) ? "Installed" : "Install Now"}</span>
        <span className="text-sm text-white/80">({app.size} MB)</span>
      </div>
    </button>
  );
};

// Main Details
const Details = () => {
  const { id } = useParams();
  const app = appsData.find((a) => a.id === parseInt(id));

  if (!app)
    return <div className="text-center py-20 text-gray-500">App not found</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* App info section */}
      <div className="flex flex-col md:flex-row gap-8 items-start mb-10">
        <img
          src={app.image}
          alt={app.title}
          className="w-40 h-40 object-contain bg-gray-100 rounded-lg p-2"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/assets/placeholder.png";
          }}
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{app.title}</h1>
          <p className="text-sm text-gray-500 mb-1">
            By{" "}
            <span className="text-purple-600 font-semibold">
              {app.companyName}
            </span>{" "}
          </p>

          <div className="flex gap-10 text-sm mt-2">
            <div className="flex flex-col py-4">
              <i className="fa-solid fa-download  text-green-600"></i>{" "}
              <p className="font-semibold text-gray-600"> Downloads</p>
              <span className="font-bold text-black-500 text-xl">
                {formatNumberShort(app.downloads)}
              </span>
            </div>
            <div className="flex flex-col py-4 ">
              <i className="fa-solid fa-star  text-orange-500"></i>
              <p className="font-semibold text-gray-600">Average Ratings</p>
              <span className="font-bold text-black-500 text-xl">
                {app.ratingAvg.toFixed(1)}
              </span>
            </div>
            <div className="flex flex-col py-4 ">
              <img
                src={reviewIcon}
                alt="Review Icon"
                className="w-4 h-4 inline-block"
              />
              <p className="font-semibold text-gray-600"> Total Reviews</p>
              <span className="font-bold text-black-500 text-xl">
                {formatNumberShort(app.reviews)}
              </span>
            </div>
          </div>

          <InstallButton app={app} />
        </div>
      </div>

      {/* Review Chart section*/}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Ratings</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            layout="vertical"
            data={app.ratings}
            margin={{ top: 10, right: 30, left: 40, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" />
            <Tooltip />
            <Bar
              dataKey="count"
              fill="#f97316"
              radius={[0, 4, 4, 0]}
              barSize={20}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Description section*/}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Description</h2>
        <p className="text-gray-700 leading-relaxed text-sm md:text-base">
          {app.description}
        </p>
      </div>

      {/* Toast container section */}
      <ToastContainer />
    </div>
  );
};

export default Details;
