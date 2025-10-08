import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { appsData } from "../Data/AllAppsData";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const Appdetails = () => {
  const { id } = useParams();
  const app = appsData.find((a) => a.id === parseInt(id));
  const [installed, setInstalled] = useState(false);
  const notify = () => toast("App installed successfully!");

  if (!app)
    return <div className="text-center py-20 text-gray-500">App not found</div>;

  const handleInstall = () => {
    setInstalled(true);
    // Show toast
    const toast = document.createElement("div");
    toast.innerText = "✅ App Installed Successfully!";
    toast.className =
      "fixed bottom-5 right-5 bg-green-600 text-white px-4 py-2 rounded shadow-lg z-50";
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* App Info */}
      <div className="flex flex-col md:flex-row gap-8 items-start mb-10">
        <img
          src={app.image}
          alt={app.title}
          className="w-40 h-40 object-contain bg-gray-100 rounded-lg p-2"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{app.title}</h1>
          <p className="text-sm text-gray-500 mb-1">By {app.companyName}</p>
          <div className="flex gap-4 text-sm text-gray-600 font-medium mt-2">
            <span>⭐ {app.ratingAvg.toFixed(1)}</span>
            <span>📥 {app.downloads.toLocaleString()} downloads</span>
            <span>📝 {app.reviews.toLocaleString()} reviews</span>
            <span>💾 {app.size} MB</span>
          </div>
          <button
            onClick={handleInstall}
            disabled={installed}
            className={`mt-4 px-6 py-2 rounded-full font-semibold transition ${
              installed
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-purple-600 hover:bg-purple-700 text-white"
            }`}
          >
            {installed ? "Installed" : "Install"}
          </button>
        </div>
      </div>
      <div>
        <button onClick={notify}>Install</button>
        <ToastContainer />
      </div>

      {/* Review Chart */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          App Review Breakdown
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={app.ratings}
            margin={{ top: 10, right: 30, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Description */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          App Description
        </h2>
        <p className="text-gray-700 leading-relaxed text-sm md:text-base">
          {app.description}
        </p>
      </div>
    </div>
  );
};

export default Appdetails;
