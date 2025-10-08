import React from "react";
import notFoundImage from "../assets/App-Error.png";

const AppNotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-yellow-50 px-4 text-center">
      {/* Illustration */}
      <img
        src={notFoundImage}
        alt="App Not Found"
        className="w-64 h-auto mb-6"
      />

      {/* Message */}
      <h1 className="text-2xl md:text-3xl font-bold text-purple-700 mb-2">
        OPPS!! APP NOT FOUND
      </h1>
      <p className="text-gray-600 text-sm md:text-base max-w-md mb-6">
        The App you are requesting is not found on our system. Please try
        another app.
      </p>

      {/* Button */}
      <button
        onClick={() => window.history.back()}
        className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-full transition duration-300"
      >
        Go Back!
      </button>
    </div>
  );
};

export default AppNotFound;
